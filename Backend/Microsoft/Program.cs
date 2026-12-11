using System.ComponentModel.DataAnnotations;
using System.Globalization;
using System.Net;
using System.Text.RegularExpressions;
using System.Threading.RateLimiting;
using System.Data;
using System.Security.Cryptography.X509Certificates;
using Finora.Api.Endpoints;
using Finora.Api.Services;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);
var frontendRoot = Path.GetFullPath(Path.Combine(builder.Environment.ContentRootPath, "..", ".."));
var serverUrls = builder.Configuration["Urls"] ?? "http://127.0.0.1:3002";
var connectionString = builder.Configuration.GetConnectionString("Finora")
    ?? throw new InvalidOperationException("ConnectionStrings:Finora is not configured.");
var lanAddress = builder.Configuration["Finora:LanAddress"];
var lanCertificatePath = builder.Configuration["Finora:LanCertificatePath"];
var lanKeyPath = builder.Configuration["Finora:LanKeyPath"];
var hasLanCertificate = !string.IsNullOrWhiteSpace(lanCertificatePath)
    && !string.IsNullOrWhiteSpace(lanKeyPath);
if ((!string.IsNullOrWhiteSpace(lanAddress) || !string.IsNullOrWhiteSpace(lanCertificatePath)
        || !string.IsNullOrWhiteSpace(lanKeyPath)) && (!hasLanCertificate || string.IsNullOrWhiteSpace(lanAddress)))
    throw new InvalidOperationException(
        "Finora:LanAddress, Finora:LanCertificatePath, and Finora:LanKeyPath must all be configured together.");
if (hasLanCertificate)
{
    if (!IPAddress.TryParse(lanAddress, out var address)
        || address.AddressFamily != System.Net.Sockets.AddressFamily.InterNetwork
        || !IsPrivateLanAddress(address))
        throw new InvalidOperationException("Finora:LanAddress must be an IPv4 address on a private LAN.");
    if (!File.Exists(lanCertificatePath) || !File.Exists(lanKeyPath))
        throw new FileNotFoundException("The configured LAN TLS certificate or private key was not found.");
    var certificate = X509Certificate2.CreateFromPemFile(lanCertificatePath, lanKeyPath);
    var localPort = new Uri(serverUrls).Port;
    builder.WebHost.ConfigureKestrel(options =>
    {
        options.ListenLocalhost(localPort);
        options.Listen(address, localPort, listenOptions => listenOptions.UseHttps(certificate));
    });
}
var allowedOrigins = builder.Configuration.GetSection("AllowedOrigins").Get<string[]>()
    ?? ["http://localhost:5500", "http://127.0.0.1:5500", "http://localhost:8765", "http://127.0.0.1:8765"];

var allowedOriginSet = new HashSet<string>(allowedOrigins, StringComparer.OrdinalIgnoreCase);
builder.Services.AddCors(options => options.AddPolicy("FinoraFrontend", policy =>
    policy.SetIsOriginAllowed(origin => allowedOriginSet.Contains(origin))
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials()));
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("login", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 10,
                Window = TimeSpan.FromMinutes(15),
                QueueLimit = 0,
                AutoReplenishment = true
            }));
});
builder.Services.AddScoped<IAccountService>(_ => new AccountService(connectionString));
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApiDocument(options =>
{
    options.Title = "Finora Microsoft SQL API";
    options.Version = "v1";
});

var app = builder.Build();
app.UseCors("FinoraFrontend");
app.UseRateLimiter();

foreach (var relativePath in new[] { "Assets", "Admin", "Login" })
{
    app.UseStaticFiles(new StaticFileOptions
    {
        FileProvider = new PhysicalFileProvider(Path.Combine(frontendRoot, relativePath)),
        RequestPath = $"/{relativePath}"
    });
}

app.UseOpenApi();
app.UseSwaggerUi();

app.MapGet("/Index.html", () =>
    Results.File(Path.Combine(frontendRoot, "Index.html"), "text/html"));

app.MapGet("/", () => Results.Ok(new
{
    name = "Finora Microsoft SQL API",
    version = "1.0.0",
    endpoints = new[]
    {
        "GET /api/v1/health",
        "GET /api/v1/health/ready",
        "GET, POST /api/v1/companies",
        "GET, POST /api/v1/clients",
        "GET, POST /api/v1/products",
        "GET /api/v1/invoices",
        "GET /api/v1/invoices/{id}",
        "POST /api/v1/invoices"
    }
}));

var api = app.MapGroup("/api/v1");

api.AddEndpointFilter(async (context, next) =>
{
    var httpContext = context.HttpContext;
    var path = httpContext.Request.Path.Value ?? "";
    var method = httpContext.Request.Method;
    if ((path == "/api/v1/auth/bootstrap/status" && method == "GET")
        || (path == "/api/v1/auth/bootstrap" && method == "POST")
        || (path == "/api/v1/auth/login" && method == "POST")
        || (path == "/api/v1/auth/me" && method == "GET")
        || path is "/api/v1/health" or "/api/v1/health/ready")
        return await next(context);

    var accountService = httpContext.RequestServices.GetRequiredService<IAccountService>();
    var user = await accountService.GetSessionAsync(
        AccountEndpoints.GetSessionToken(httpContext), httpContext.RequestAborted);
    if (user is null)
        return Results.Unauthorized();

    httpContext.Items["Finora.AuthenticatedUser"] = user;
    var isLogout = path == "/api/v1/auth/logout" && method == "POST";
    var isClientDataRequest = method == "GET"
        && (path == "/api/v1/client-workspace" || path == "/api/v1/portal");
    var isClientProfileUpdate = method == "PUT" && path == "/api/v1/client-workspace/client";
    if (user.ClientId is not null && !isClientDataRequest && !isClientProfileUpdate && !isLogout)
        return Results.Forbid();
    if (user.ClientId is null
        && (path.StartsWith("/api/v1/portal", StringComparison.Ordinal)
            || path.StartsWith("/api/v1/client-workspace", StringComparison.Ordinal)))
        return Results.Forbid();

    var requiredPermission = isLogout ? null : GetRequiredPermission(method, path);
    if (!isLogout && requiredPermission is null)
        return Results.Forbid();
    if (requiredPermission is not null)
    {
        var grantedPermissions = user.Permissions.ToHashSet(StringComparer.Ordinal);
        var hasPermission = requiredPermission.Split('|')
            .Any(permission => grantedPermissions.Contains(permission)
                || (permission.EndsWith(".view", StringComparison.Ordinal)
                    && grantedPermissions.Contains(permission[..^5] + ".manage")));
        if (!hasPermission)
            return Results.Json(
                new { error = new { code = "forbidden", message = "Your account is not permitted to access this resource." } },
                statusCode: StatusCodes.Status403Forbidden);
    }

    if (httpContext.Request.Method is not ("GET" or "HEAD" or "OPTIONS")
        && (!httpContext.Request.Headers.TryGetValue("X-Finora-Request", out var requestMarker)
            || requestMarker != "1"))
        return Results.Json(
            new { error = new { code = "csrf_validation_failed", message = "The request could not be verified." } },
            statusCode: StatusCodes.Status403Forbidden);

    var response = await next(context);
    var responseStatus = response is IStatusCodeHttpResult statusResult
        ? statusResult.StatusCode ?? StatusCodes.Status200OK
        : StatusCodes.Status200OK;
    if (responseStatus is >= 200 and < 300
        && (method is "POST" or "PUT" or "PATCH" or "DELETE")
        && TryGetHistoryResource(path, out var resourceType, out var resourceId))
    {
        await RecordHistoryEventAsync(
            connectionString, user, GetHistoryAction(method), resourceType, resourceId,
            httpContext.RequestAborted);
    }

    return response;
});

api.MapGet("/health", () => Results.Ok(new { status = "ok", service = "finora-microsoft-sql-api" }));

api.MapGet("/health/ready", async (ILogger<Program> logger) =>
{
    try
    {
        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync();
        await using var command = new SqlCommand("SELECT 1;", connection);
        await command.ExecuteScalarAsync();
        return Results.Ok(new { status = "ready", database = GetDatabaseName(connectionString) });
    }
    catch (SqlException exception)
    {
        logger.LogError(exception, "SQL Server readiness check failed.");
        return Results.Json(
            new { error = new { code = "database_unavailable", message = "The database is not available." } },
            statusCode: StatusCodes.Status503ServiceUnavailable);
    }
});

api.MapAccountEndpoints();

api.MapGet("/history", async (
    HttpRequest request,
    HttpContext httpContext,
    CancellationToken cancellationToken) =>
{
    var takeText = request.Query["take"].FirstOrDefault();
    var take = string.IsNullOrWhiteSpace(takeText) ? 50 : int.TryParse(takeText, out var parsedTake)
        ? parsedTake
        : 0;
    if (take is < 1 or > 100)
        return Invalid("take", "take must be an integer from 1 to 100.");

    var beforeText = request.Query["before"].FirstOrDefault();
    long? beforeId = null;
    if (beforeText is not null)
    {
        if (!long.TryParse(beforeText, out var parsedBefore) || parsedBefore < 1)
            return Invalid("before", "before must be a positive history ID.");
        beforeId = parsedBefore;
    }

    var user = AccountEndpoints.GetAuthenticatedUser(httpContext);
    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        SELECT TOP (@limit) history_id, actor_user_id, actor_name, action, resource_type,
               resource_id, result, occurred_at
        FROM history_events
        WHERE company_id = @companyId
          AND (@beforeId IS NULL OR history_id < @beforeId)
        ORDER BY history_id DESC;
        """, connection);
    command.Parameters.AddWithValue("@companyId", user.CompanyId);
    command.Parameters.AddWithValue("@beforeId", beforeId.HasValue ? beforeId.Value : DBNull.Value);
    command.Parameters.AddWithValue("@limit", take + 1);
    await using var reader = await command.ExecuteReaderAsync(cancellationToken);
    var events = new List<HistoryEventResponse>();
    while (await reader.ReadAsync(cancellationToken))
    {
        events.Add(new HistoryEventResponse(
            reader.GetInt64(0),
            reader.IsDBNull(1) ? null : reader.GetInt32(1),
            reader.GetString(2),
            reader.GetString(3),
            reader.GetString(4),
            NullableString(reader, 5),
            reader.GetString(6),
            DateTime.SpecifyKind(reader.GetDateTime(7), DateTimeKind.Utc)));
    }

    var hasMore = events.Count > take;
    if (hasMore) events.RemoveAt(events.Count - 1);
    return Results.Ok(new
    {
        data = events,
        hasMore,
        nextCursor = hasMore && events.Count > 0 ? (long?)events[^1].Id : null
    });
});

api.MapPost("/history/workflows", async (
    HistoryWorkflowInput input,
    HttpContext httpContext,
    CancellationToken cancellationToken) =>
{
    if (input.Action is not (
        "workflow.created" or "workflow.updated" or "workflow.activated" or
        "workflow.paused" or "workflow.deleted" or "workflow.tested" or
        "workflow.executed" or "workflow.task.completed"))
        return Invalid("action", "The workflow history action is invalid.");
    if (!RequiredText(input.ResourceId, 100, out var resourceId))
        return Invalid("resourceId", "resourceId is required and must be 100 characters or fewer.");

    var user = AccountEndpoints.GetAuthenticatedUser(httpContext);
    var resourceType = input.Action == "workflow.task.completed" ? "workflow_tasks" : "workflows";
    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        INSERT INTO history_events
            (company_id, actor_user_id, actor_name, action, resource_type, resource_id, result)
        VALUES
            (@companyId, @actorUserId, @actorName, @action, @resourceType, @resourceId, N'success');
        """, connection);
    command.Parameters.AddWithValue("@companyId", user.CompanyId);
    command.Parameters.AddWithValue("@actorUserId", user.Id);
    command.Parameters.AddWithValue("@actorName", user.FullName);
    command.Parameters.AddWithValue("@action", input.Action);
    command.Parameters.AddWithValue("@resourceType", resourceType);
    command.Parameters.AddWithValue("@resourceId", resourceId);
    await command.ExecuteNonQueryAsync(cancellationToken);
    return Results.StatusCode(StatusCodes.Status201Created);
});

api.MapGet("/companies", async (HttpContext httpContext) =>
{
    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        WITH company_hierarchy AS (
            SELECT company_id, parent_company_id, name, tax_number, email, phone, created_at, 0 AS depth
            FROM companies
            WHERE company_id = @companyId
            UNION ALL
            SELECT child.company_id, child.parent_company_id, child.name,
                   child.tax_number, child.email, child.phone, child.created_at, parent.depth + 1
            FROM companies AS child
            INNER JOIN company_hierarchy AS parent
                ON child.parent_company_id = parent.company_id
        )
        SELECT company_id, parent_company_id, name, tax_number, email, phone, created_at, depth
        FROM company_hierarchy
        ORDER BY depth, name
        OPTION (MAXRECURSION 100);
        """, connection);
    command.Parameters.AddWithValue("@companyId", AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId);
    await using var reader = await command.ExecuteReaderAsync();
    var companies = new List<CompanyResponse>();
    while (await reader.ReadAsync())
    {
        companies.Add(new CompanyResponse(
            reader.GetInt32(0),
            reader.IsDBNull(1) ? null : reader.GetInt32(1),
            reader.GetString(2),
            NullableString(reader, 3),
            NullableString(reader, 4),
            NullableString(reader, 5),
            reader.GetDateTime(6),
            reader.GetInt32(7)));
    }
    return Results.Ok(new { data = companies });
});

api.MapPost("/companies", async Task<IResult> (
    CompanyInput input,
    HttpContext httpContext,
    IAccountService accounts,
    CancellationToken cancellationToken) =>
{
    if (!RequiredText(input.Name, 200, out var name))
        return Invalid("name", "name is required and must be 200 characters or fewer.");
    if (!RequiredText(input.AdminFullName, 200, out var adminFullName)
        || !ValidEmail(input.AdminEmail)
        || input.AdminPassword is not { Length: >= 8 and <= 256 })
        return Invalid("administrator", "Administrator name, valid email, and a password of at least 8 characters are required.");
    if (!OptionalText(input.TaxNumber, 50, out var taxNumber)
        || !OptionalText(input.Phone, 30, out var phone)
        || !ValidEmail(input.Email))
        return Invalid("contact", "Tax number, phone, or email is invalid.");

    try
    {
        var company = await accounts.CreateChildCompanyAsync(
            AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId,
            new CompanyRegistrationRequest(
                name, taxNumber, input.Email?.Trim(), phone,
                adminFullName, input.AdminEmail!.Trim(), input.AdminPassword!),
            cancellationToken);
        return Results.Created($"/api/v1/companies/{company.Id}", new { data = company });
    }
    catch (DuplicateCompanyException)
    {
        return Results.Conflict(new
        {
            error = new
            {
                code = "duplicate_company",
                message = "A company with this name or tax number already exists."
            }
        });
    }
    catch (DuplicateUserEmailException)
    {
        return Results.Conflict(new
        {
            error = new
            {
                code = "duplicate_user",
                message = "A user with this email already exists."
            }
        });
    }
    catch (SqlException exception) when (exception.Number is 2601 or 2627)
    {
        return Results.Conflict(new
        {
            error = new
            {
                code = "duplicate_record",
                message = "The company name or administrator email is already in use."
            }
        });
    }
});

api.MapPut("/companies/{id:int}", async Task<IResult> (
    int id,
    CompanyUpdateInput input,
    HttpContext httpContext,
    CancellationToken cancellationToken) =>
{
    if (id < 1 || !RequiredText(input.Name, 200, out var name))
        return Invalid("name", "A valid company ID and name are required.");
    if (!OptionalText(input.TaxNumber, 50, out var taxNumber)
        || !OptionalText(input.Phone, 30, out var phone)
        || !ValidEmail(input.Email))
        return Invalid("contact", "Tax number, phone, or email is invalid.");

    await using var connection = await OpenConnectionAsync(connectionString);
    var companyId = AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId;
    await using (var scopeCommand = new SqlCommand("""
        ;WITH company_hierarchy AS (
            SELECT company_id FROM companies WHERE company_id = @companyId
            UNION ALL
            SELECT child.company_id
            FROM companies AS child
            INNER JOIN company_hierarchy AS parent ON child.parent_company_id = parent.company_id
        )
        SELECT CAST(CASE WHEN EXISTS (
            SELECT 1 FROM company_hierarchy WHERE company_id = @id
        ) THEN 1 ELSE 0 END AS bit)
        OPTION (MAXRECURSION 100);
        """, connection))
    {
        scopeCommand.Parameters.AddWithValue("@companyId", companyId);
        scopeCommand.Parameters.AddWithValue("@id", id);
        if (!(bool)(await scopeCommand.ExecuteScalarAsync(cancellationToken))!)
            return Results.NotFound();
    }

    await using (var duplicateCommand = new SqlCommand("""
        SELECT CAST(CASE WHEN EXISTS (
            SELECT 1 FROM companies
            WHERE company_id <> @id
              AND (UPPER(LTRIM(RTRIM(name))) = UPPER(LTRIM(RTRIM(@name)))
                   OR (@taxNumber IS NOT NULL AND tax_number IS NOT NULL
                       AND UPPER(LTRIM(RTRIM(tax_number))) = UPPER(LTRIM(RTRIM(@taxNumber)))))
        ) THEN 1 ELSE 0 END AS bit);
        """, connection))
    {
        duplicateCommand.Parameters.AddWithValue("@id", id);
        duplicateCommand.Parameters.AddWithValue("@name", name);
        duplicateCommand.Parameters.AddWithValue("@taxNumber", (object?)taxNumber ?? DBNull.Value);
        if ((bool)(await duplicateCommand.ExecuteScalarAsync(cancellationToken))!)
            return Results.Conflict(new
            {
                error = new
                {
                    code = "duplicate_company",
                    message = "A company with this name or tax number already exists."
                }
            });
    }

    await using var command = new SqlCommand("""
        UPDATE companies
        SET name = @name, tax_number = @taxNumber, email = @email, phone = @phone
        WHERE company_id = @id;
        """, connection);
    command.Parameters.AddWithValue("@id", id);
    command.Parameters.AddWithValue("@name", name);
    command.Parameters.AddWithValue("@taxNumber", (object?)taxNumber ?? DBNull.Value);
    command.Parameters.AddWithValue("@email", (object?)input.Email?.Trim() ?? DBNull.Value);
    command.Parameters.AddWithValue("@phone", (object?)phone ?? DBNull.Value);
    try
    {
        return await command.ExecuteNonQueryAsync(cancellationToken) == 1
            ? Results.NoContent()
            : Results.NotFound();
    }
    catch (SqlException exception) when (exception.Number is 2601 or 2627)
    {
        return Results.Conflict(new
        {
            error = new
            {
                code = "duplicate_company",
                message = "A company with this name or tax number already exists."
            }
        });
    }
}).WithSummary("Update a company in the authenticated company hierarchy.");

api.MapDelete("/companies/{id:int}", async Task<IResult> (
    int id,
    HttpContext httpContext,
    CancellationToken cancellationToken) =>
{
    if (id < 1) return Invalid("id", "The company ID must be positive.");
    await using var connection = await OpenConnectionAsync(connectionString);
    var companyId = AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId;

    await using (var scopeCommand = new SqlCommand("""
        ;WITH company_hierarchy AS (
            SELECT company_id FROM companies WHERE company_id = @companyId
            UNION ALL
            SELECT child.company_id
            FROM companies AS child
            INNER JOIN company_hierarchy AS parent ON child.parent_company_id = parent.company_id
        )
        SELECT CAST(CASE WHEN EXISTS (
            SELECT 1 FROM company_hierarchy WHERE company_id = @id
        ) THEN 1 ELSE 0 END AS bit)
        OPTION (MAXRECURSION 100);
        """, connection))
    {
        scopeCommand.Parameters.AddWithValue("@companyId", companyId);
        scopeCommand.Parameters.AddWithValue("@id", id);
        if (!(bool)(await scopeCommand.ExecuteScalarAsync(cancellationToken))!)
            return Results.NotFound();
    }
    if (id == companyId)
        return Results.Conflict(new
        {
            error = new
            {
                code = "company_protected",
                message = "The active company cannot be deleted."
            }
        });

    await using var command = new SqlCommand("""
        DELETE company
        FROM companies AS company
        WHERE company.company_id = @id
          AND NOT EXISTS (SELECT 1 FROM companies child WHERE child.parent_company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM app_users WHERE company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM clients WHERE company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM products WHERE company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM invoices WHERE company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM subscriptions WHERE company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM logistics_shipments WHERE company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM agt_submissions WHERE company_id = company.company_id)
          AND NOT EXISTS (SELECT 1 FROM workflows WHERE company_id = company.company_id);
        """, connection);
    command.Parameters.AddWithValue("@id", id);
    if (await command.ExecuteNonQueryAsync(cancellationToken) == 1)
        return Results.NoContent();
    return Results.Conflict(new
    {
        error = new
        {
            code = "company_has_records",
            message = "Delete or move this subsidiary's users, records, and child companies before deleting it."
        }
    });
}).WithSummary("Delete an empty subsidiary company without removing associated business data.");

api.MapGet("/clients", async (HttpContext httpContext) =>
{
    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        SELECT client_id, name, email, phone, tax_number, client_type, status, city, address, created_at
        FROM clients
        WHERE company_id = @companyId
        ORDER BY name;
        """, connection);
    command.Parameters.AddWithValue("@companyId", AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId);
    await using var reader = await command.ExecuteReaderAsync();
    var clients = new List<ClientResponse>();
    while (await reader.ReadAsync())
    {
        clients.Add(new ClientResponse(
            reader.GetInt32(0), reader.GetString(1), NullableString(reader, 2),
            NullableString(reader, 3), NullableString(reader, 4), reader.GetString(5),
            reader.GetString(6), NullableString(reader, 7), NullableString(reader, 8),
            reader.GetDateTime(9)));
    }
    return Results.Ok(new { data = clients });
});

api.MapPost("/clients", async Task<IResult> (
    ClientInput input,
    HttpContext httpContext,
    CancellationToken cancellationToken) =>
{
    if (!RequiredText(input.Name, 200, out var name))
        return Invalid("name", "name is required and must be 200 characters or fewer.");
    if (!OptionalText(input.Phone, 30, out var phone)
        || !RequiredText(input.TaxNumber, 50, out var taxNumber)
        || !OptionalText(input.City, 100, out var city)
        || !OptionalText(input.Address, 300, out var address)
        || !ValidEmail(input.Email))
        return Invalid("contact", "Tax number, phone, city, address, or email is invalid.");
    var clientType = input.Type?.Trim();
    var clientStatus = input.Status?.Trim();
    if (clientType is not ("Particular" or "Empresa" or "Estado"))
        return Invalid("type", "The client type is invalid.");
    if (clientStatus is not ("Activo" or "Inactivo"))
        return Invalid("status", "The client status is invalid.");

    await using var connection = await OpenConnectionAsync(connectionString);
    var companyId = AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId;
    await using (var duplicateCommand = new SqlCommand("""
        SELECT CAST(CASE WHEN EXISTS (
            SELECT 1 FROM clients
            WHERE company_id = @companyId
              AND UPPER(LTRIM(RTRIM(tax_number))) = UPPER(@taxNumber)
        ) THEN 1 ELSE 0 END AS bit);
        """, connection))
    {
        duplicateCommand.Parameters.AddWithValue("@companyId", companyId);
        duplicateCommand.Parameters.AddWithValue("@taxNumber", taxNumber);
        if ((bool)(await duplicateCommand.ExecuteScalarAsync(cancellationToken))!)
        {
            return Results.Conflict(new
            {
                error = new
                {
                    code = "duplicate_client",
                    message = "A client with this tax number already exists in the company."
                }
            });
        }
    }
    await using var command = new SqlCommand("""
        INSERT INTO clients
            (company_id, name, email, phone, tax_number, client_type, status, city, address)
        OUTPUT INSERTED.client_id, INSERTED.name, INSERTED.email,
               INSERTED.phone, INSERTED.tax_number, INSERTED.client_type,
               INSERTED.status, INSERTED.city, INSERTED.address, INSERTED.created_at
        VALUES (@companyId, @name, @email, @phone, @taxNumber, @clientType, @status, @city, @address);
        """, connection);
    command.Parameters.AddWithValue("@companyId", companyId);
    command.Parameters.AddWithValue("@name", name);
    AddNullable(command, "email", SqlDbType.NVarChar, input.Email?.Trim());
    AddNullable(command, "phone", SqlDbType.NVarChar, phone);
    AddNullable(command, "taxNumber", SqlDbType.NVarChar, taxNumber);
    command.Parameters.AddWithValue("@clientType", clientType);
    command.Parameters.AddWithValue("@status", clientStatus);
    AddNullable(command, "city", SqlDbType.NVarChar, city);
    AddNullable(command, "address", SqlDbType.NVarChar, address);
    await using var reader = await command.ExecuteReaderAsync();
    await reader.ReadAsync();
    var client = new ClientResponse(
        reader.GetInt32(0), reader.GetString(1), NullableString(reader, 2),
        NullableString(reader, 3), NullableString(reader, 4), reader.GetString(5),
        reader.GetString(6), NullableString(reader, 7), NullableString(reader, 8),
        reader.GetDateTime(9));
    return Results.Json(new { data = client }, statusCode: StatusCodes.Status201Created);
});

api.MapPut("/clients/{id:int}", async Task<IResult> (
    int id,
    ClientInput input,
    HttpContext httpContext,
    CancellationToken cancellationToken) =>
{
    if (id < 1 || !RequiredText(input.Name, 200, out var name))
        return Invalid("name", "A valid client ID and name are required.");
    if (!OptionalText(input.Phone, 30, out var phone)
        || !RequiredText(input.TaxNumber, 50, out var taxNumber)
        || !OptionalText(input.City, 100, out var city)
        || !OptionalText(input.Address, 300, out var address)
        || !ValidEmail(input.Email))
        return Invalid("contact", "Tax number, phone, city, address, or email is invalid.");
    var clientType = input.Type?.Trim();
    var clientStatus = input.Status?.Trim();
    if (clientType is not ("Particular" or "Empresa" or "Estado"))
        return Invalid("type", "The client type is invalid.");
    if (clientStatus is not ("Activo" or "Inactivo"))
        return Invalid("status", "The client status is invalid.");

    await using var connection = await OpenConnectionAsync(connectionString);
    var companyId = AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId;
    await using (var duplicateCommand = new SqlCommand("""
        SELECT CAST(CASE WHEN EXISTS (
            SELECT 1 FROM clients
            WHERE company_id = @companyId AND client_id <> @id
              AND UPPER(LTRIM(RTRIM(tax_number))) = UPPER(LTRIM(RTRIM(@taxNumber)))
        ) THEN 1 ELSE 0 END AS bit);
        """, connection))
    {
        duplicateCommand.Parameters.AddWithValue("@companyId", companyId);
        duplicateCommand.Parameters.AddWithValue("@id", id);
        duplicateCommand.Parameters.AddWithValue("@taxNumber", taxNumber);
        if ((bool)(await duplicateCommand.ExecuteScalarAsync(cancellationToken))!)
            return Results.Conflict(new
            {
                error = new
                {
                    code = "duplicate_client",
                    message = "A client with this tax number already exists in the company."
                }
            });
    }

    await using var command = new SqlCommand("""
        UPDATE clients
        SET name = @name, email = @email, phone = @phone, tax_number = @taxNumber,
            client_type = @clientType, status = @status, city = @city, address = @address
        OUTPUT INSERTED.client_id, INSERTED.name, INSERTED.email,
               INSERTED.phone, INSERTED.tax_number, INSERTED.client_type,
               INSERTED.status, INSERTED.city, INSERTED.address, INSERTED.created_at
        WHERE client_id = @id AND company_id = @companyId;
        """, connection);
    command.Parameters.AddWithValue("@id", id);
    command.Parameters.AddWithValue("@companyId", companyId);
    command.Parameters.AddWithValue("@name", name);
    AddNullable(command, "email", SqlDbType.NVarChar, input.Email?.Trim());
    AddNullable(command, "phone", SqlDbType.NVarChar, phone);
    AddNullable(command, "taxNumber", SqlDbType.NVarChar, taxNumber);
    command.Parameters.AddWithValue("@clientType", clientType);
    command.Parameters.AddWithValue("@status", clientStatus);
    AddNullable(command, "city", SqlDbType.NVarChar, city);
    AddNullable(command, "address", SqlDbType.NVarChar, address);
    await using var reader = await command.ExecuteReaderAsync(cancellationToken);
    if (!await reader.ReadAsync(cancellationToken))
        return Results.NotFound();
    var client = new ClientResponse(
        reader.GetInt32(0), reader.GetString(1), NullableString(reader, 2),
        NullableString(reader, 3), NullableString(reader, 4), reader.GetString(5),
        reader.GetString(6), NullableString(reader, 7), NullableString(reader, 8),
        reader.GetDateTime(9));
    return Results.Ok(new { data = client });
}).WithSummary("Update a client belonging to the authenticated company.");

api.MapDelete("/clients/{id:int}", async Task<IResult> (
    int id,
    HttpContext httpContext,
    CancellationToken cancellationToken) =>
{
    if (id < 1) return Invalid("id", "The client ID must be positive.");
    await using var connection = await OpenConnectionAsync(connectionString);
    var companyId = AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId;
    await using var command = new SqlCommand("""
        DELETE client
        FROM clients AS client
        WHERE client.client_id = @id AND client.company_id = @companyId
          AND NOT EXISTS (SELECT 1 FROM app_users WHERE client_id = client.client_id)
          AND NOT EXISTS (SELECT 1 FROM invoices WHERE client_id = client.client_id)
          AND NOT EXISTS (SELECT 1 FROM payments WHERE client_id = client.client_id)
          AND NOT EXISTS (SELECT 1 FROM subscriptions WHERE client_id = client.client_id)
          AND NOT EXISTS (SELECT 1 FROM logistics_shipments WHERE client_id = client.client_id);
        """, connection);
    command.Parameters.AddWithValue("@id", id);
    command.Parameters.AddWithValue("@companyId", companyId);
    if (await command.ExecuteNonQueryAsync(cancellationToken) == 1)
        return Results.NoContent();

    await using var existsCommand = new SqlCommand("""
        SELECT CAST(CASE WHEN EXISTS (
            SELECT 1 FROM clients WHERE client_id = @id AND company_id = @companyId
        ) THEN 1 ELSE 0 END AS bit);
        """, connection);
    existsCommand.Parameters.AddWithValue("@id", id);
    existsCommand.Parameters.AddWithValue("@companyId", companyId);
    if (!(bool)(await existsCommand.ExecuteScalarAsync(cancellationToken))!)
        return Results.NotFound();
    return Results.Conflict(new
    {
        error = new
        {
            code = "client_has_records",
            message = "This client has users, invoices, subscriptions, payments, or shipments and cannot be deleted."
        }
    });
}).WithSummary("Delete a client only when no accounts or business records depend on it.");

api.MapGet("/products", async (HttpContext httpContext) =>
{
    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        SELECT product_id, name, description, unit_price, currency, is_active, created_at
        FROM products
        WHERE company_id = @companyId
        ORDER BY name;
        """, connection);
    command.Parameters.AddWithValue("@companyId", AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId);
    await using var reader = await command.ExecuteReaderAsync();
    var products = new List<ProductResponse>();
    while (await reader.ReadAsync())
    {
        products.Add(new ProductResponse(
            reader.GetInt32(0), reader.GetString(1), NullableString(reader, 2),
            reader.GetDecimal(3), reader.GetString(4).Trim(), reader.GetBoolean(5),
            reader.GetDateTime(6)));
    }
    return Results.Ok(new { data = products });
});

api.MapPost("/products", async Task<IResult> (ProductInput input, HttpContext httpContext) =>
{
    if (!RequiredText(input.Name, 200, out var name))
        return Invalid("name", "name is required and must be 200 characters or fewer.");
    if (!OptionalText(input.Description, 1000, out var description))
        return Invalid("description", "description must be 1000 characters or fewer.");
    if (input.UnitPrice is null or < 0
        || !HasTwoDecimalPlaces(input.UnitPrice.Value)
        || !ValidCurrency(input.Currency, out var currency))
        return Invalid("price", "unitPrice must be non-negative with at most two decimals, and currency must be a three-letter code.");

    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        INSERT INTO products (company_id, name, description, unit_price, currency, is_active)
        OUTPUT INSERTED.product_id, INSERTED.name, INSERTED.description,
               INSERTED.unit_price, INSERTED.currency, INSERTED.is_active, INSERTED.created_at
        VALUES (@companyId, @name, @description, @unitPrice, @currency, @isActive);
        """, connection);
    command.Parameters.AddWithValue("@companyId", AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId);
    command.Parameters.AddWithValue("@name", name);
    AddNullable(command, "description", SqlDbType.NVarChar, description);
    command.Parameters.AddWithValue("@unitPrice", RoundMoney(input.UnitPrice.Value));
    command.Parameters["@unitPrice"].Precision = 18;
    command.Parameters["@unitPrice"].Scale = 2;
    command.Parameters.AddWithValue("@currency", currency);
    command.Parameters.AddWithValue("@isActive", input.IsActive ?? true);
    await using var reader = await command.ExecuteReaderAsync();
    await reader.ReadAsync();
    var product = new ProductResponse(
        reader.GetInt32(0), reader.GetString(1), NullableString(reader, 2),
        reader.GetDecimal(3), reader.GetString(4).Trim(), reader.GetBoolean(5),
        reader.GetDateTime(6));
    return Results.Json(new { data = product }, statusCode: StatusCodes.Status201Created);
});

api.MapGet("/invoices", async (HttpRequest request, HttpContext httpContext) =>
{
    var takeText = request.Query["take"].FirstOrDefault();
    var take = string.IsNullOrWhiteSpace(takeText) ? 100 : int.TryParse(takeText, out var parsedTake)
        ? parsedTake
        : 0;
    if (take is < 1 or > 500)
        return Invalid("take", "take must be an integer from 1 to 500.");

    var status = request.Query["status"].FirstOrDefault();
    if (status is not null && !ValidStatus(status))
        return Invalid("status", "status must be Pago, Pendente, Vencido, or Rascunho.");

    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        SELECT TOP (@take)
            i.invoice_id, i.invoice_number, i.company_id, co.name,
            i.client_id, cl.name, cl.email, i.issue_date, i.due_date, i.status,
            i.currency, i.subtotal, i.tax_rate, i.discount, i.total, i.created_at
        FROM invoices AS i
        INNER JOIN clients AS cl ON cl.client_id = i.client_id
        LEFT JOIN companies AS co ON co.company_id = i.company_id
        WHERE i.company_id = @companyId
          AND (@status IS NULL OR i.status = @status)
        ORDER BY i.issue_date DESC, i.invoice_id DESC;
        """, connection);
    command.Parameters.AddWithValue("@take", take);
    command.Parameters.AddWithValue("@companyId", AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId);
    AddNullable(command, "status", SqlDbType.NVarChar, status);
    await using var reader = await command.ExecuteReaderAsync();
    var invoices = new List<InvoiceResponse>();
    while (await reader.ReadAsync())
        invoices.Add(ReadInvoice(reader));
    return Results.Ok(new { data = invoices });
});

api.MapGet("/invoices/{id:int}", async Task<IResult> (int id, HttpContext httpContext) =>
{
    if (id < 1) return Invalid("id", "id must be a positive integer.");
    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        SELECT i.invoice_id, i.invoice_number, i.company_id, co.name,
               i.client_id, cl.name, cl.email, i.issue_date, i.due_date, i.status,
               i.currency, i.subtotal, i.tax_rate, i.discount, i.total, i.created_at
        FROM invoices AS i
        INNER JOIN clients AS cl ON cl.client_id = i.client_id
        LEFT JOIN companies AS co ON co.company_id = i.company_id
        WHERE i.invoice_id = @id AND i.company_id = @companyId;
        """, connection);
    command.Parameters.AddWithValue("@id", id);
    command.Parameters.AddWithValue("@companyId", AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId);
    await using var reader = await command.ExecuteReaderAsync();
    if (!await reader.ReadAsync())
        return Results.NotFound(new { error = new { code = "invoice_not_found", message = "Invoice not found." } });
    var invoice = ReadInvoice(reader);
    await reader.CloseAsync();

    await using var itemsCommand = new SqlCommand("""
        SELECT invoice_item_id, product_id, description, quantity, unit_price, line_total
        FROM invoice_items
        WHERE invoice_id = @id
        ORDER BY invoice_item_id;
        """, connection);
    itemsCommand.Parameters.AddWithValue("@id", id);
    await using var itemsReader = await itemsCommand.ExecuteReaderAsync();
    var items = new List<InvoiceItemResponse>();
    while (await itemsReader.ReadAsync())
    {
        items.Add(new InvoiceItemResponse(
            itemsReader.GetInt32(0),
            itemsReader.IsDBNull(1) ? null : itemsReader.GetInt32(1),
            itemsReader.GetString(2), itemsReader.GetDecimal(3),
            itemsReader.GetDecimal(4), itemsReader.GetDecimal(5)));
    }
    return Results.Ok(new { data = invoice with { Items = items } });
});

api.MapPost("/invoices", async Task<IResult> (InvoiceInput input, HttpContext httpContext) =>
{
    if (!RequiredText(input.InvoiceNumber, 50, out var invoiceNumber))
        return Invalid("invoiceNumber", "invoiceNumber is required and must be 50 characters or fewer.");
    if (input.ClientId < 1 || input.CompanyId is < 1)
        return Invalid("clientId", "clientId and companyId must be positive IDs.");
    if (!TryDate(input.IssueDate, out var issueDate) || !TryDate(input.DueDate, out var dueDate)
        || dueDate < issueDate)
        return Invalid("dates", "issueDate and dueDate must use YYYY-MM-DD and dueDate cannot precede issueDate.");
    if (!ValidStatus(input.Status ?? "Pendente"))
        return Invalid("status", "status must be Pago, Pendente, Vencido, or Rascunho.");
    if (!ValidCurrency(input.Currency, out var currency))
        return Invalid("currency", "currency must be a three-letter code.");
    if (input.TaxRate is < 0 or > 100
        || input.Discount is < 0
        || (input.TaxRate is not null && !HasTwoDecimalPlaces(input.TaxRate.Value))
        || (input.Discount is not null && !HasTwoDecimalPlaces(input.Discount.Value)))
        return Invalid("amounts", "taxRate must be from 0 to 100, discount cannot be negative, and both must have at most two decimals.");
    if (input.Items is null or { Count: < 1 or > 100 })
        return Invalid("items", "items must contain between 1 and 100 entries.");

    var items = new List<InvoiceItemInput>();
    foreach (var item in input.Items)
    {
        if (item.ProductId is < 1 || !RequiredText(item.Description, 500, out var description)
            || item.Quantity is null or <= 0 || item.UnitPrice is null or < 0
            || (item.Quantity is not null && !HasTwoDecimalPlaces(item.Quantity.Value))
            || (item.UnitPrice is not null && !HasTwoDecimalPlaces(item.UnitPrice.Value)))
            return Invalid("items", "Each item needs a description, positive quantity, and non-negative unitPrice, with at most two decimals.");
        items.Add(item with { Description = description });
    }

    var taxRate = input.TaxRate ?? 0;
    var subtotal = RoundMoney(items.Sum(item => item.Quantity!.Value * item.UnitPrice!.Value));
    var tax = RoundMoney(subtotal * taxRate / 100);
    var discount = RoundMoney(input.Discount ?? 0);
    if (discount > subtotal + tax)
        return Invalid("discount", "discount cannot exceed subtotal plus tax.");
    var total = RoundMoney(subtotal + tax - discount);

    await using var connection = await OpenConnectionAsync(connectionString);
    var companyId = AccountEndpoints.GetAuthenticatedUser(httpContext).CompanyId;
    await using (var ownershipCommand = new SqlCommand("""
        SELECT CAST(CASE WHEN EXISTS (
            SELECT 1 FROM clients
            WHERE client_id = @clientId AND company_id = @companyId
        ) THEN 1 ELSE 0 END AS bit);
        """, connection))
    {
        ownershipCommand.Parameters.AddWithValue("@clientId", input.ClientId);
        ownershipCommand.Parameters.AddWithValue("@companyId", companyId);
        if (!(bool)(await ownershipCommand.ExecuteScalarAsync())!)
            return Invalid("clientId", "clientId must belong to the authenticated company.");
    }

    var productIds = items.Where(item => item.ProductId is not null)
        .Select(item => item.ProductId!.Value).Distinct().ToArray();
    if (productIds.Length > 0)
    {
        await using var productOwnershipCommand = new SqlCommand("""
            SELECT COUNT_BIG(DISTINCT product_id)
            FROM products
            WHERE company_id = @companyId
              AND product_id IN (SELECT TRY_CONVERT(int, value) FROM STRING_SPLIT(@productIds, ','));
            """, connection);
        productOwnershipCommand.Parameters.AddWithValue("@companyId", companyId);
        productOwnershipCommand.Parameters.AddWithValue("@productIds", string.Join(',', productIds));
        var ownedProductCount = (long)(await productOwnershipCommand.ExecuteScalarAsync())!;
        if (ownedProductCount != productIds.Length)
            return Invalid("items", "Every referenced product must belong to the authenticated company.");
    }

    await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync();
    try
    {
        await using var command = new SqlCommand("""
            INSERT INTO invoices
                (invoice_number, company_id, client_id, issue_date, due_date, status,
                 currency, subtotal, tax_rate, discount, total)
            OUTPUT INSERTED.invoice_id, INSERTED.invoice_number, INSERTED.company_id,
                   INSERTED.client_id, INSERTED.issue_date, INSERTED.due_date,
                   INSERTED.status, INSERTED.currency, INSERTED.subtotal,
                   INSERTED.tax_rate, INSERTED.discount, INSERTED.total, INSERTED.created_at
            VALUES
                (@invoiceNumber, @companyId, @clientId, @issueDate, @dueDate, @status,
                 @currency, @subtotal, @taxRate, @discount, @total);
            """, connection, transaction);
        command.Parameters.AddWithValue("@invoiceNumber", invoiceNumber);
        command.Parameters.AddWithValue("@companyId", companyId);
        command.Parameters.AddWithValue("@clientId", input.ClientId);
        command.Parameters.AddWithValue("@issueDate", issueDate);
        command.Parameters.AddWithValue("@dueDate", dueDate);
        command.Parameters.AddWithValue("@status", input.Status ?? "Pendente");
        command.Parameters.AddWithValue("@currency", currency);
        AddDecimal(command, "subtotal", subtotal, 18, 2);
        AddDecimal(command, "taxRate", taxRate, 5, 2);
        AddDecimal(command, "discount", discount, 18, 2);
        AddDecimal(command, "total", total, 18, 2);
        await using var reader = await command.ExecuteReaderAsync();
        await reader.ReadAsync();
        var savedInvoice = new InvoiceResponse(
            reader.GetInt32(0), reader.GetString(1),
            reader.IsDBNull(2) ? null : reader.GetInt32(2), null,
            reader.GetInt32(3), null, null, reader.GetDateTime(4), reader.GetDateTime(5),
            reader.GetString(6), reader.GetString(7).Trim(), reader.GetDecimal(8),
            reader.GetDecimal(9), reader.GetDecimal(10), reader.GetDecimal(11),
            reader.GetDateTime(12), []);
        await reader.CloseAsync();

        var savedItems = new List<InvoiceItemResponse>();
        foreach (var item in items)
        {
            var lineTotal = RoundMoney(item.Quantity!.Value * item.UnitPrice!.Value);
            await using var itemCommand = new SqlCommand("""
                INSERT INTO invoice_items
                    (invoice_id, product_id, description, quantity, unit_price, line_total)
                OUTPUT INSERTED.invoice_item_id
                VALUES (@invoiceId, @productId, @description, @quantity, @unitPrice, @lineTotal);
                """, connection, transaction);
            itemCommand.Parameters.AddWithValue("@invoiceId", savedInvoice.Id);
            itemCommand.Parameters.Add(new SqlParameter("@productId", SqlDbType.Int)
            {
                Value = item.ProductId is null ? DBNull.Value : item.ProductId.Value
            });
            itemCommand.Parameters.AddWithValue("@description", item.Description!);
            AddDecimal(itemCommand, "quantity", item.Quantity.Value, 18, 2);
            AddDecimal(itemCommand, "unitPrice", item.UnitPrice.Value, 18, 2);
            AddDecimal(itemCommand, "lineTotal", lineTotal, 18, 2);
            var itemId = (int)(await itemCommand.ExecuteScalarAsync())!;
            savedItems.Add(new InvoiceItemResponse(
                itemId, item.ProductId, item.Description!, item.Quantity.Value,
                item.UnitPrice.Value, lineTotal));
        }

        await transaction.CommitAsync();
        return Results.Created(
            $"/api/v1/invoices/{savedInvoice.Id}",
            new { data = savedInvoice with { Items = savedItems } });
    }
    catch (SqlException exception) when (
        SqlServerErrors.IsUniqueViolation(exception) || SqlServerErrors.IsForeignKeyViolation(exception))
    {
        await transaction.RollbackAsync();
        return Results.Conflict(new
        {
            error = new
            {
                code = SqlServerErrors.IsUniqueViolation(exception)
                    ? "duplicate_record"
                    : "related_record",
                message = "The invoice number or a referenced company, client, or product is invalid."
            }
        });
    }
});

if (hasLanCertificate)
    app.Run();
else
    app.Run(serverUrls);

static bool IsPrivateLanAddress(IPAddress address)
{
    var bytes = address.GetAddressBytes();
    return bytes[0] == 10
        || (bytes[0] == 172 && bytes[1] is >= 16 and <= 31)
        || (bytes[0] == 192 && bytes[1] == 168);
}

static async Task<SqlConnection> OpenConnectionAsync(string connectionString)
{
    var connection = new SqlConnection(connectionString);
    await connection.OpenAsync();
    return connection;
}

static string? GetDatabaseName(string connectionString) =>
    new SqlConnectionStringBuilder(connectionString).InitialCatalog;

static string? GetRequiredPermission(string method, string path)
{
    var isRead = method is "GET" or "HEAD";
    var action = isRead ? "view" : "manage";
    if (path.StartsWith("/api/v1/history/workflows", StringComparison.Ordinal))
        return "workflows.manage";
    if (path.StartsWith("/api/v1/history", StringComparison.Ordinal))
        return "history.view";
    if (path.StartsWith("/api/v1/portal", StringComparison.Ordinal))
        return "portal.view";
    if (path == "/api/v1/client-workspace")
        return "dashboard.view|clients.view|clients.manage|invoices.view|payments.view|subscriptions.view|portal.view";
    if (path == "/api/v1/client-workspace/client")
        return "clients.manage";
    if (path.StartsWith("/api/v1/client-users/clients", StringComparison.Ordinal))
        return "client_users.manage";
    if (path.StartsWith("/api/v1/client-users", StringComparison.Ordinal))
        return $"client_users.{action}";
    if (path.StartsWith("/api/v1/users", StringComparison.Ordinal))
        return $"users.{action}";
    if (path.StartsWith("/api/v1/profiles", StringComparison.Ordinal)
        || path.StartsWith("/api/v1/permissions", StringComparison.Ordinal))
        return isRead ? "users.view|profiles.manage" : "profiles.manage";
    if (path.StartsWith("/api/v1/companies", StringComparison.Ordinal))
        return $"companies.{action}";
    if (path.StartsWith("/api/v1/clients", StringComparison.Ordinal))
        return $"clients.{action}";
    if (path.StartsWith("/api/v1/products", StringComparison.Ordinal))
        return $"products.{action}";
    if (path.StartsWith("/api/v1/invoices", StringComparison.Ordinal))
        return $"invoices.{action}";
    return null;
}

static bool TryGetHistoryResource(
    string path, out string resourceType, out string? resourceId)
{
    var segments = path.Split('/', StringSplitOptions.RemoveEmptyEntries);
    resourceType = segments.Length > 2 ? segments[2] : "";
    resourceId = segments.Length > 3 ? segments[3] : null;
    return resourceType is "companies" or "clients" or "products" or "invoices"
        or "users" or "profiles" or "client-users";
}

static string GetHistoryAction(string method) => method switch
{
    "POST" => "created",
    "PUT" or "PATCH" => "updated",
    "DELETE" => "deleted",
    _ => throw new ArgumentOutOfRangeException(nameof(method), method, "Unsupported history action.")
};

static async Task RecordHistoryEventAsync(
    string connectionString,
    AuthenticatedUser user,
    string action,
    string resourceType,
    string? resourceId,
    CancellationToken cancellationToken)
{
    await using var connection = await OpenConnectionAsync(connectionString);
    await using var command = new SqlCommand("""
        INSERT INTO history_events
            (company_id, actor_user_id, actor_name, action, resource_type, resource_id, result)
        VALUES
            (@companyId, @actorUserId, @actorName, @action, @resourceType, @resourceId, N'success');
        """, connection);
    command.Parameters.AddWithValue("@companyId", user.CompanyId);
    command.Parameters.AddWithValue("@actorUserId", user.Id);
    command.Parameters.AddWithValue("@actorName", user.FullName);
    command.Parameters.AddWithValue("@action", action);
    command.Parameters.AddWithValue("@resourceType", resourceType);
    AddNullable(command, "resourceId", SqlDbType.NVarChar, resourceId);
    await command.ExecuteNonQueryAsync(cancellationToken);
}

static string? NullableString(SqlDataReader reader, int ordinal) =>
    reader.IsDBNull(ordinal) ? null : reader.GetString(ordinal);

static void AddNullable(
    SqlCommand command,
    string name,
    SqlDbType type,
    string? value)
{
    var parameter = command.Parameters.Add("@" + name, type);
    if (type is SqlDbType.NVarChar or SqlDbType.VarChar)
        parameter.Size = value?.Length ?? 1;
    parameter.Value = value is null ? DBNull.Value : value;
}

static void AddDecimal(SqlCommand command, string name, decimal value, byte precision, byte scale)
{
    var parameter = command.Parameters.Add("@" + name, SqlDbType.Decimal);
    parameter.Precision = precision;
    parameter.Scale = scale;
    parameter.Value = RoundMoney(value);
}

static decimal RoundMoney(decimal value) => decimal.Round(value, 2, MidpointRounding.AwayFromZero);

static bool HasTwoDecimalPlaces(decimal value) => decimal.Round(value, 2) == value;

static bool RequiredText(string? value, int maxLength, out string result)
{
    result = value?.Trim() ?? "";
    return result.Length > 0 && result.Length <= maxLength;
}

static bool OptionalText(string? value, int maxLength, out string? result)
{
    result = string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    return result is null || result.Length <= maxLength;
}

static bool ValidEmail(string? value) =>
    string.IsNullOrWhiteSpace(value)
    || (value.Length <= 254 && new EmailAddressAttribute().IsValid(value.Trim()));

static bool ValidCurrency(string? value, out string currency)
{
    currency = string.IsNullOrWhiteSpace(value) ? "AOA" : value.Trim().ToUpperInvariant();
    return Regex.IsMatch(currency, "^[A-Z]{3}$", RegexOptions.CultureInvariant);
}

static bool ValidStatus(string value) =>
    value is "Pago" or "Pendente" or "Vencido" or "Rascunho";

static bool TryDate(string? value, out DateTime date) =>
    DateTime.TryParseExact(
        value,
        "yyyy-MM-dd",
        CultureInfo.InvariantCulture,
        DateTimeStyles.None,
        out date);

static IResult Invalid(string field, string message) =>
    Results.ValidationProblem(new Dictionary<string, string[]> { [field] = [message] });

static InvoiceResponse ReadInvoice(SqlDataReader reader) =>
    new(
        reader.GetInt32(0), reader.GetString(1),
        reader.IsDBNull(2) ? null : reader.GetInt32(2), NullableString(reader, 3),
        reader.GetInt32(4), NullableString(reader, 5), NullableString(reader, 6),
        reader.GetDateTime(7), reader.GetDateTime(8), reader.GetString(9),
        reader.GetString(10).Trim(), reader.GetDecimal(11), reader.GetDecimal(12),
        reader.GetDecimal(13), reader.GetDecimal(14), reader.GetDateTime(15), []);

record CompanyInput(
    string? Name, string? TaxNumber, string? Email, string? Phone,
    string? AdminFullName, string? AdminEmail, string? AdminPassword);
/// <summary>Fields that can be changed when updating a company.</summary>
internal sealed record CompanyUpdateInput(
    string? Name, string? TaxNumber, string? Email, string? Phone);
record CompanyResponse(
    int Id, int? ParentCompanyId, string Name, string? TaxNumber, string? Email,
    string? Phone, DateTime CreatedAt, int HierarchyDepth);
record ClientInput(
    string? Name, string? Email, string? Phone, string? TaxNumber,
    string? Type, string? Status, string? City, string? Address);
record ClientResponse(
    int Id, string Name, string? Email, string? Phone, string? TaxNumber,
    string Type, string Status, string? City, string? Address, DateTime CreatedAt);
record ProductInput(string? Name, string? Description, decimal? UnitPrice, string? Currency, bool? IsActive);
record ProductResponse(
    int Id, string Name, string? Description, decimal UnitPrice,
    string Currency, bool IsActive, DateTime CreatedAt);
record InvoiceInput(
    string? InvoiceNumber, int ClientId, int? CompanyId, string? IssueDate,
    string? DueDate, string? Status, string? Currency, decimal? TaxRate,
    decimal? Discount, List<InvoiceItemInput>? Items);
record InvoiceItemInput(int? ProductId, string? Description, decimal? Quantity, decimal? UnitPrice);
record InvoiceItemResponse(
    int Id, int? ProductId, string Description, decimal Quantity, decimal UnitPrice, decimal LineTotal);
record InvoiceResponse(
    int Id, string InvoiceNumber, int? CompanyId, string? CompanyName,
    int ClientId, string? ClientName, string? ClientEmail, DateTime IssueDate,
    DateTime DueDate, string Status, string Currency, decimal Subtotal,
    decimal TaxRate, decimal Discount, decimal Total, DateTime CreatedAt,
    List<InvoiceItemResponse> Items);
record HistoryWorkflowInput(string? Action, string? ResourceId);
record HistoryEventResponse(
    long Id, int? ActorUserId, string ActorName, string Action,
    string ResourceType, string? ResourceId, string Result, DateTime OccurredAt);
