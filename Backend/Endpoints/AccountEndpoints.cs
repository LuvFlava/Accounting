using System.ComponentModel.DataAnnotations;
using System.Net;
using Finora.Api.Services;
using Microsoft.AspNetCore.RateLimiting;
using Npgsql;

namespace Finora.Api.Endpoints;

public static class AccountEndpoints
{
    public static void MapAccountEndpoints(this RouteGroupBuilder api)
    {
        var auth = api.MapGroup("/auth");

        auth.MapGet("/bootstrap/status", async (
            IConfiguration configuration,
            IAccountService accounts,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            var keyConfigured = (configuration["Bootstrap:Key"]?.Length ?? 0) >= 32;
            return Results.Ok(new
            {
                available = keyConfigured
                    && IsLoopbackAddress(httpContext.Connection.RemoteIpAddress)
                    && await accounts.IsBootstrapAvailableAsync(cancellationToken)
            });
        }).WithSummary("Check whether initial administrator setup is available.");

        auth.MapPost("/bootstrap", async (
            BootstrapRequest request,
            IConfiguration configuration,
            IAccountService accounts,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            if (!ValidText(request.CompanyName, 200)
                || !ValidText(request.FullName, 200)
                || !ValidEmail(request.Email)
                || !ValidPassword(request.Password))
                return Invalid("setup", "Company name, administrator name, valid email, and a password of at least 8 characters are required.");
            if (!IsLoopbackAddress(httpContext.Connection.RemoteIpAddress))
                return Results.Forbid();

            try
            {
                var bootstrapKey = configuration["Bootstrap:Key"];
                var session = await accounts.BootstrapAsync(
                    bootstrapKey, bootstrapKey, request, cancellationToken);
                if (session is null)
                    return Results.Json(
                        new { error = new { code = "setup_unavailable", message = "Initial administrator setup is unavailable." } },
                        statusCode: StatusCodes.Status401Unauthorized);
                SetSessionCookie(httpContext, session);
                return Results.Ok(new { user = session.User, expiresAt = session.ExpiresAt });
            }
            catch (AccountConflictException)
            {
                return Results.Conflict(new { error = new { code = "setup_completed", message = "Initial setup has already been completed." } });
            }
            catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UniqueViolation)
            {
                return Results.Conflict(new { error = new { code = "duplicate_record", message = "The company or account already exists." } });
            }
        }).WithSummary("Create the first company administrator from the local machine.")
            .RequireRateLimiting("login");

        auth.MapPost("/login", async (
            LoginRequest request,
            IAccountService accounts,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            if (!ValidEmail(request.Email) || string.IsNullOrEmpty(request.Password))
                return Invalid("credentials", "Enter a valid email address and password.");
            var session = await accounts.LoginAsync(request.Email!, request.Password, cancellationToken);
            if (session is null)
                return Results.Json(
                    new { error = new { code = "invalid_credentials", message = "Email or password is incorrect." } },
                    statusCode: StatusCodes.Status401Unauthorized);
            SetSessionCookie(httpContext, session);
            return Results.Ok(new { user = session.User, expiresAt = session.ExpiresAt });
        }).WithSummary("Sign in and create a secure browser session.")
            .RequireRateLimiting("login");

        auth.MapGet("/me", async (
            IAccountService accounts,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            var user = await accounts.GetSessionAsync(GetSessionToken(httpContext), cancellationToken);
            return user is null ? Results.Unauthorized() : Results.Ok(new { user });
        }).WithSummary("Return the current user's identity and effective permissions.");

        auth.MapPost("/logout", async (
            IAccountService accounts,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            await accounts.LogoutAsync(GetSessionToken(httpContext), cancellationToken);
            DeleteSessionCookie(httpContext);
            return Results.NoContent();
        }).WithSummary("Revoke the current browser session.");

        api.MapGet("/users", async (
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var user = GetAuthenticatedUser(httpContext);
            var users = await accounts.GetCompanyUsersAsync(user.CompanyId, cancellationToken);
            return Results.Ok(new { data = users });
        }).WithSummary("List company users.");

        api.MapPost("/users", async (
            CreateCompanyUserRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (!ValidText(request.FullName, 200) || !ValidEmail(request.Email)
                || !ValidPassword(request.Password) || request.ProfileId < 1)
                return Invalid("user", "A name, valid email, password of at least 8 characters, and access profile are required.");
            try
            {
                var created = await accounts.CreateCompanyUserAsync(
                    GetAuthenticatedUser(httpContext).CompanyId, request, cancellationToken);
                return Results.Created($"/api/v1/users/{created.Id}", new { data = created });
            }
            catch (DuplicateUserEmailException)
            {
                return Conflict("duplicate_user", "A user with this email already exists.");
            }
            catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UniqueViolation)
            {
                return Conflict("duplicate_user", "A user with this email already exists in the company.");
            }
            catch (ArgumentException exception)
            {
                return Invalid("profileId", exception.Message);
            }
        }).WithSummary("Create a company user account.");

        api.MapPut("/users/{id:int}", async (
            int id,
            UpdateCompanyUserRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (id < 1 || !ValidText(request.FullName, 200) || !ValidEmail(request.Email)
                || (request.Password is not null && request.Password.Length > 0 && !ValidPassword(request.Password))
                || request.ProfileId < 1)
                return Invalid("user", "The user details, email, and access profile are invalid.");
            try
            {
                var updated = await accounts.UpdateCompanyUserAsync(
                    GetAuthenticatedUser(httpContext).CompanyId, id, request, cancellationToken);
                return updated is null ? Results.NotFound() : Results.Ok(new { data = updated });
            }
            catch (DuplicateUserEmailException)
            {
                return Conflict("duplicate_user", "A user with this email already exists.");
            }
            catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UniqueViolation)
            {
                return Conflict("duplicate_user", "A user with this email already exists in the company.");
            }
            catch (ArgumentException exception)
            {
                return Invalid("profileId", exception.Message);
            }
        }).WithSummary("Update a company user and optionally change their password.");

        api.MapDelete("/users/{id:int}", async (
            int id,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (id < 1) return Invalid("id", "The user ID must be positive.");
            try
            {
                var user = GetAuthenticatedUser(httpContext);
                var deleted = await accounts.DeleteCompanyUserAsync(
                    user.CompanyId, id, user.Id, cancellationToken);
                return deleted ? Results.NoContent() : Results.NotFound();
            }
            catch (AccountConflictException exception)
            {
                return Conflict("account_protection", exception.Message);
            }
        }).WithSummary("Delete a company user account.");

        api.MapGet("/profiles", async (
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var profiles = await accounts.GetProfilesAsync(
                GetAuthenticatedUser(httpContext).CompanyId, cancellationToken);
            return Results.Ok(new { data = profiles });
        }).WithSummary("List company access profiles and permissions.");

        api.MapGet("/permissions", async (
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var permissions = await accounts.GetPermissionsAsync(cancellationToken);
            return Results.Ok(new { data = permissions });
        }).WithSummary("List permissions that can be assigned to company profiles.");

        api.MapPost("/profiles", async (
            SaveAccessProfileRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (!ValidText(request.Name, 100) || !ValidText(request.Description, 1000)
                || request.Permissions is null || request.Permissions.Length > 50)
                return Invalid("profile", "A profile name, description, and valid permission list are required.");
            try
            {
                var created = await accounts.CreateProfileAsync(
                    GetAuthenticatedUser(httpContext).CompanyId, request, cancellationToken);
                return Results.Created($"/api/v1/profiles/{created.Id}", new { data = created });
            }
            catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UniqueViolation)
            {
                return Conflict("duplicate_profile", "A profile with this name already exists.");
            }
            catch (ArgumentException exception)
            {
                return Invalid("permissions", exception.Message);
            }
        }).WithSummary("Create a company access profile.");

        api.MapPut("/profiles/{id:int}", async (
            int id,
            SaveAccessProfileRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (id < 1 || !ValidText(request.Name, 100) || !ValidText(request.Description, 1000)
                || request.Permissions is null || request.Permissions.Length > 50)
                return Invalid("profile", "The profile details and permission list are invalid.");
            try
            {
                var updated = await accounts.UpdateProfileAsync(
                    GetAuthenticatedUser(httpContext).CompanyId, id, request, cancellationToken);
                return updated is null ? Results.NotFound() : Results.Ok(new { data = updated });
            }
            catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UniqueViolation)
            {
                return Conflict("duplicate_profile", "A profile with this name already exists.");
            }
            catch (ArgumentException exception)
            {
                return Invalid("permissions", exception.Message);
            }
        }).WithSummary("Update a profile's permissions.");

        api.MapDelete("/profiles/{id:int}", async (
            int id,
            HttpRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (id < 1) return Invalid("id", "The profile ID must be positive.");
            var replacementText = request.Query["replacementProfileId"].FirstOrDefault();
            int? replacementId = null;
            if (replacementText is not null)
            {
                if (!int.TryParse(replacementText, out var parsed) || parsed < 1)
                    return Invalid("replacementProfileId", "The replacement profile ID is invalid.");
                replacementId = parsed;
            }
            try
            {
                var deleted = await accounts.DeleteProfileAsync(
                    GetAuthenticatedUser(httpContext).CompanyId, id, replacementId, cancellationToken);
                return deleted ? Results.NoContent() : Results.NotFound();
            }
            catch (AccountConflictException exception)
            {
                return Conflict("profile_in_use", exception.Message);
            }
            catch (ArgumentException exception)
            {
                return Invalid("replacementProfileId", exception.Message);
            }
        }).WithSummary("Delete an access profile, optionally reassigning its users.");

        api.MapGet("/client-users/clients", async (
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var clients = await accounts.GetClientsForUsersAsync(
                GetAuthenticatedUser(httpContext).CompanyId, cancellationToken);
            return Results.Ok(new { data = clients });
        }).WithSummary("List company clients available for client portal accounts.");

        api.MapGet("/client-users", async (
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var users = await accounts.GetClientUsersAsync(
                GetAuthenticatedUser(httpContext).CompanyId, cancellationToken);
            return Results.Ok(new { data = users });
        }).WithSummary("List client portal user accounts.");

        api.MapGet("/client-users/permission-options", async (
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var permissions = await accounts.GetClientUserPermissionsAsync(cancellationToken);
            return Results.Ok(new { data = permissions });
        }).WithSummary("List permissions available to individual client application accounts.");

        api.MapGet("/client-users/{id:int}", async (
            int id,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (id < 1) return Invalid("id", "The user ID must be positive.");
            var user = await accounts.GetClientUserAsync(
                GetAuthenticatedUser(httpContext).CompanyId, id, cancellationToken);
            return user is null ? Results.NotFound() : Results.Ok(new { data = user });
        }).WithSummary("Return a client user, permissions, and linked billing history.");

        api.MapPost("/client-users", async (
            CreateClientUserRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (request.ClientId < 1 || !ValidText(request.FullName, 200)
                || !ValidEmail(request.Email) || !ValidPassword(request.Password)
                || !ValidOptionalText(request.PersonalTaxNumber, 50, out var personalTaxNumber)
                || request.Permissions is null || request.Permissions.Length == 0)
                return Invalid("user", "Select a client, at least one permission, and provide a name, valid email, and password of at least 8 characters.");
            try
            {
                var created = await accounts.CreateClientUserAsync(
                    GetAuthenticatedUser(httpContext).CompanyId,
                    request with { PersonalTaxNumber = personalTaxNumber },
                    cancellationToken);
                return Results.Created($"/api/v1/client-users/{created.Id}", new { data = created });
            }
            catch (DuplicateUserEmailException)
            {
                return Conflict("duplicate_user", "A user with this email already exists.");
            }
            catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UniqueViolation)
            {
                return Conflict("duplicate_user", "A user with this email already exists in the company.");
            }
            catch (ArgumentException exception)
            {
                return Invalid("user", exception.Message);
            }
        }).WithSummary("Create an individually permissioned account linked to a client record.");

        api.MapPut("/client-users/{id:int}", async (
            int id,
            UpdateClientUserRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (id < 1 || request.ClientId < 1 || !ValidText(request.FullName, 200)
                || !ValidEmail(request.Email)
                || !ValidOptionalText(request.PersonalTaxNumber, 50, out var personalTaxNumber)
                || (!string.IsNullOrEmpty(request.Password) && !ValidPassword(request.Password))
                || request.Status is not ("active" or "inactive")
                || request.Permissions is null || request.Permissions.Length == 0)
                return Invalid("user", "Provide a valid client, name, email, status, and at least one permission. Optional passwords must be at least 8 characters.");
            try
            {
                var updated = await accounts.UpdateClientUserAsync(
                    GetAuthenticatedUser(httpContext).CompanyId, id,
                    request with { PersonalTaxNumber = personalTaxNumber },
                    cancellationToken);
                return updated is null ? Results.NotFound() : Results.Ok(new { data = updated });
            }
            catch (DuplicateUserEmailException)
            {
                return Conflict("duplicate_user", "A user with this email already exists.");
            }
            catch (PostgresException exception) when (exception.SqlState == PostgresErrorCodes.UniqueViolation)
            {
                return Conflict("duplicate_user", "A user with this email already exists in the company.");
            }
            catch (ArgumentException exception)
            {
                return Invalid("user", exception.Message);
            }
        }).WithSummary("Update a client application's account and direct permissions.");

        api.MapDelete("/client-users/{id:int}", async (
            int id,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (id < 1) return Invalid("id", "The user ID must be positive.");
            var deleted = await accounts.DeleteClientUserAsync(
                GetAuthenticatedUser(httpContext).CompanyId, id, cancellationToken);
            return deleted ? Results.NoContent() : Results.NotFound();
        }).WithSummary("Revoke a client portal user account.");

        api.MapGet("/portal", async (
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var portal = await accounts.GetClientPortalAsync(
                GetAuthenticatedUser(httpContext), cancellationToken);
            return portal is null ? Results.Forbid() : Results.Ok(new { data = portal });
        }).WithSummary("Return only the signed-in client's own details and invoices.");

        api.MapGet("/client-workspace", async (
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            var workspace = await accounts.GetClientWorkspaceAsync(
                GetAuthenticatedUser(httpContext), cancellationToken);
            return workspace is null ? Results.Forbid() : Results.Ok(new { data = workspace });
        }).WithSummary("Return only the signed-in client's permitted workspace data.");

        api.MapPut("/client-workspace/client", async (
            UpdateClientProfileRequest request,
            HttpContext httpContext,
            IAccountService accounts,
            CancellationToken cancellationToken) =>
        {
            if (!ValidOptionalText(request.Email, 254, out var email)
                || (email is not null && !ValidEmail(email))
                || !ValidOptionalText(request.Phone, 30, out var phone)
                || !ValidOptionalText(request.TaxNumber, 50, out var taxNumber)
                || !ValidOptionalText(request.City, 100, out var city)
                || !ValidOptionalText(request.Address, 300, out var address))
                return Invalid("client", "Client contact details exceed their allowed lengths or contain an invalid email.");
            var user = GetAuthenticatedUser(httpContext);
            var updated = await accounts.UpdateClientWorkspaceAsync(
                user,
                request with { Email = email, Phone = phone, TaxNumber = taxNumber, City = city, Address = address },
                cancellationToken);
            return updated ? Results.NoContent() : Results.NotFound();
        }).WithSummary("Update the signed-in client's own contact details.");
    }

    public static AuthenticatedUser GetAuthenticatedUser(HttpContext httpContext) =>
        httpContext.Items["Finora.AuthenticatedUser"] as AuthenticatedUser
        ?? throw new InvalidOperationException("The authenticated user was not populated.");

    public static string? GetSessionToken(HttpContext httpContext) =>
        httpContext.Request.Cookies["finora_session"];

    public static void SetSessionCookie(HttpContext httpContext, CreatedSession session)
    {
        httpContext.Response.Cookies.Append("finora_session", session.Token, new CookieOptions
        {
            HttpOnly = true,
            Secure = httpContext.Request.IsHttps || !IsLocalHost(httpContext.Request.Host.Host),
            SameSite = SameSiteMode.Strict,
            Path = "/",
            Expires = session.ExpiresAt,
            IsEssential = true
        });
    }

    public static void DeleteSessionCookie(HttpContext httpContext) =>
        httpContext.Response.Cookies.Delete("finora_session", new CookieOptions
        {
            HttpOnly = true,
            Secure = httpContext.Request.IsHttps || !IsLocalHost(httpContext.Request.Host.Host),
            SameSite = SameSiteMode.Strict,
            Path = "/"
        });

    private static bool IsLocalHost(string host) =>
        host.Equals("localhost", StringComparison.OrdinalIgnoreCase)
        || host.Equals("127.0.0.1", StringComparison.Ordinal)
        || host.Equals("::1", StringComparison.Ordinal);

    private static bool IsLoopbackAddress(IPAddress? address) =>
        address is not null
        && (IPAddress.IsLoopback(address)
            || (address.IsIPv4MappedToIPv6 && IPAddress.IsLoopback(address.MapToIPv4())));

    private static bool ValidText(string? value, int maximumLength) =>
        !string.IsNullOrWhiteSpace(value) && value.Trim().Length <= maximumLength;

    private static bool ValidOptionalText(string? value, int maximumLength, out string? result)
    {
        result = string.IsNullOrWhiteSpace(value) ? null : value.Trim();
        return result is null || result.Length <= maximumLength;
    }

    private static bool ValidPassword(string? value) => value is { Length: >= 8 and <= 256 };

    private static bool ValidEmail(string? value) =>
        value is { Length: <= 254 }
        && new EmailAddressAttribute().IsValid(value.Trim());

    private static IResult Invalid(string field, string message) =>
        Results.ValidationProblem(new Dictionary<string, string[]> { [field] = [message] });

    private static IResult Conflict(string code, string message) =>
        Results.Conflict(new { error = new { code, message } });
}
