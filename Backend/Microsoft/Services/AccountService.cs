using System.Security.Cryptography;
using System.Text;
using System.Data;
using Microsoft.Data.SqlClient;

namespace Finora.Api.Services;

public interface IAccountService
{
    Task<bool> IsBootstrapAvailableAsync(CancellationToken cancellationToken);
    Task<CreatedSession?> BootstrapAsync(
        string? submittedKey, string? configuredKey, BootstrapRequest request, CancellationToken cancellationToken);
    Task<CreatedSession?> LoginAsync(string email, string password, CancellationToken cancellationToken);
    Task<AuthenticatedUser?> GetSessionAsync(string? token, CancellationToken cancellationToken);
    Task LogoutAsync(string? token, CancellationToken cancellationToken);
    Task<IReadOnlyList<CompanyUserResponse>> GetCompanyUsersAsync(int companyId, CancellationToken cancellationToken);
    Task<RegisteredCompanyResponse> CreateChildCompanyAsync(
        int parentCompanyId, CompanyRegistrationRequest request, CancellationToken cancellationToken);
    Task<IReadOnlyList<AccessProfileResponse>> GetProfilesAsync(int companyId, CancellationToken cancellationToken);
    Task<IReadOnlyList<PermissionResponse>> GetPermissionsAsync(CancellationToken cancellationToken);
    Task<CompanyUserResponse> CreateCompanyUserAsync(
        int companyId, CreateCompanyUserRequest request, CancellationToken cancellationToken);
    Task<CompanyUserResponse?> UpdateCompanyUserAsync(
        int companyId, int userId, UpdateCompanyUserRequest request, CancellationToken cancellationToken);
    Task<bool> DeleteCompanyUserAsync(
        int companyId, int userId, int actorUserId, CancellationToken cancellationToken);
    Task<AccessProfileResponse> CreateProfileAsync(
        int companyId, SaveAccessProfileRequest request, CancellationToken cancellationToken);
    Task<AccessProfileResponse?> UpdateProfileAsync(
        int companyId, int profileId, SaveAccessProfileRequest request, CancellationToken cancellationToken);
    Task<bool> DeleteProfileAsync(
        int companyId, int profileId, int? replacementProfileId, CancellationToken cancellationToken);
    Task<IReadOnlyList<ClientOptionResponse>> GetClientsForUsersAsync(int companyId, CancellationToken cancellationToken);
    Task<IReadOnlyList<ClientUserResponse>> GetClientUsersAsync(int companyId, CancellationToken cancellationToken);
    Task<IReadOnlyList<ClientUserPermissionResponse>> GetClientUserPermissionsAsync(CancellationToken cancellationToken);
    Task<ClientUserDetailResponse?> GetClientUserAsync(
        int companyId, int userId, CancellationToken cancellationToken);
    Task<ClientUserResponse> CreateClientUserAsync(
        int companyId, CreateClientUserRequest request, CancellationToken cancellationToken);
    Task<ClientUserResponse?> UpdateClientUserAsync(
        int companyId, int userId, UpdateClientUserRequest request, CancellationToken cancellationToken);
    Task<bool> DeleteClientUserAsync(int companyId, int userId, CancellationToken cancellationToken);
    Task<ClientPortalResponse?> GetClientPortalAsync(AuthenticatedUser user, CancellationToken cancellationToken);
    Task<ClientUserDetailResponse?> GetClientWorkspaceAsync(
        AuthenticatedUser user, CancellationToken cancellationToken);
    Task<bool> UpdateClientWorkspaceAsync(
        AuthenticatedUser user, UpdateClientProfileRequest request, CancellationToken cancellationToken);
}

public sealed class AccountService(string connectionString) : IAccountService
{
    private static readonly string[] AllCompanyPermissions =
    [
        "dashboard.view", "invoices.view", "invoices.manage", "clients.view", "clients.manage",
        "companies.view", "companies.manage", "products.view", "products.manage", "payments.view",
        "payments.manage", "subscriptions.view", "subscriptions.manage", "logistics.view",
        "logistics.manage", "agt.view", "agt.manage", "reports.view", "history.view", "workflows.view",
        "workflows.manage", "users.view", "users.manage", "profiles.manage", "settings.view", "client_users.view",
        "client_users.manage"
    ];

    private static readonly ClientUserPermissionResponse[] ClientUserPermissionCatalog =
    [
        new("dashboard.view", "Aceder ao painel"),
        new("clients.view", "Consultar os dados do cliente"),
        new("clients.manage", "Actualizar os dados do próprio cliente"),
        new("invoices.view", "Consultar facturas"),
        new("payments.view", "Consultar pagamentos"),
        new("subscriptions.view", "Consultar subscrições"),
        new("portal.view", "Aceder ao portal do cliente")
    ];

    private static readonly HashSet<string> ClientUserPermissionCodes =
        ClientUserPermissionCatalog.Select(permission => permission.Code)
            .ToHashSet(StringComparer.Ordinal);

    private static readonly PermissionResponse[] PermissionCatalog =
    [
        new("dashboard.view", "View the dashboard"),
        new("invoices.view", "View invoices"),
        new("invoices.manage", "Create and manage invoices"),
        new("clients.view", "View clients"),
        new("clients.manage", "Create and manage clients"),
        new("companies.view", "View company settings"),
        new("companies.manage", "Manage company settings"),
        new("products.view", "View products"),
        new("products.manage", "Create and manage products"),
        new("payments.view", "View payments"),
        new("payments.manage", "Manage payments"),
        new("subscriptions.view", "View subscriptions"),
        new("subscriptions.manage", "Manage subscriptions"),
        new("logistics.view", "View logistics"),
        new("logistics.manage", "Manage logistics"),
        new("agt.view", "View AGT submissions"),
        new("agt.manage", "Manage AGT submissions"),
        new("reports.view", "View reports"),
        new("history.view", "View company activity history"),
        new("workflows.view", "View workflows"),
        new("workflows.manage", "Manage workflows"),
        new("users.view", "View company users"),
        new("users.manage", "Manage company users"),
        new("profiles.manage", "Manage access profiles"),
        new("settings.view", "View application settings"),
        new("client_users.view", "View client portal users"),
        new("client_users.manage", "Manage client portal users"),
        new("portal.view", "View the client portal")
    ];

    private readonly string _connectionString = connectionString;

    public async Task<bool> IsBootstrapAvailableAsync(CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand(
            "SELECT NOT EXISTS (SELECT 1 FROM app_users) AND NOT EXISTS (SELECT 1 FROM companies);",
            connection);
        return (bool)(await command.ExecuteScalarAsync(cancellationToken))!;
    }

    public async Task<CreatedSession?> BootstrapAsync(
        string? submittedKey,
        string? configuredKey,
        BootstrapRequest request,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrEmpty(submittedKey)
            || string.IsNullOrEmpty(configuredKey)
            || configuredKey.Length < 32
            || !CryptographicOperations.FixedTimeEquals(
                Encoding.UTF8.GetBytes(submittedKey),
                Encoding.UTF8.GetBytes(configuredKey)))
            return null;

        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await using (var lockCommand = new SqlCommand(
            """
            DECLARE @lockResult int;
            EXEC @lockResult = sys.sp_getapplock
                @Resource = N'Finora.InitialBootstrap',
                @LockMode = N'Exclusive',
                @LockOwner = N'Transaction',
                @LockTimeout = 10000;
            IF @lockResult < 0 THROW 51000, 'Could not acquire the initial setup lock.', 1;
            """, connection, transaction))
            await lockCommand.ExecuteNonQueryAsync(cancellationToken);

        await using (var availabilityCommand = new SqlCommand(
            """
            SELECT CAST(CASE
                WHEN NOT EXISTS (SELECT 1 FROM app_users)
                 AND NOT EXISTS (SELECT 1 FROM companies)
                THEN 1 ELSE 0 END AS bit);
            """,
            connection,
            transaction))
        {
            if (!(bool)(await availabilityCommand.ExecuteScalarAsync(cancellationToken))!)
                throw new AccountConflictException("Initial setup has already been completed.");
        }

        int companyId;
        await using (var companyCommand = new SqlCommand(
            "INSERT INTO companies (name) OUTPUT INSERTED.company_id VALUES (@name);",
            connection,
            transaction))
        {
            companyCommand.Parameters.AddWithValue("@name", request.CompanyName.Trim());
            companyId = (int)(await companyCommand.ExecuteScalarAsync(cancellationToken))!;
        }

        var masterProfileId = await InsertProfileAsync(
            connection, transaction, companyId, "Master", "Full control over all company modules.",
            AllCompanyPermissions, cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Administrator", "Full access to all company modules.",
            AllCompanyPermissions, cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Gestora", "Manage billing, clients, and reports.",
            [
                "dashboard.view", "invoices.view", "invoices.manage", "clients.view", "clients.manage",
                "companies.view", "products.view", "products.manage", "payments.view", "payments.manage",
                "subscriptions.view", "subscriptions.manage", "logistics.view", "agt.view", "reports.view",
                "history.view",
                "workflows.view", "workflows.manage", "users.view", "users.manage", "profiles.manage",
                "client_users.view", "client_users.manage"
            ], cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Contabilista", "Manage invoices and view client records.",
            [
                "dashboard.view", "invoices.view", "invoices.manage", "clients.view",
                "products.view", "payments.view", "reports.view"
            ], cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Client portal", "Read-only access to the client's own records.",
            ["portal.view"], cancellationToken);

        int userId;
        await using (var userCommand = new SqlCommand("""
            INSERT INTO app_users (company_id, profile_id, full_name, email, status)
            OUTPUT INSERTED.user_id
            VALUES (@companyId, @profileId, @name, @email, 'active');
            """, connection, transaction))
        {
            userCommand.Parameters.AddWithValue("@companyId", companyId);
            userCommand.Parameters.AddWithValue("@profileId", masterProfileId);
            userCommand.Parameters.AddWithValue("@name", request.FullName.Trim());
            userCommand.Parameters.AddWithValue("@email", request.Email.Trim());
            userId = (int)(await userCommand.ExecuteScalarAsync(cancellationToken))!;
        }

        await InsertPasswordAsync(connection, transaction, userId, request.Password, cancellationToken);
        var createdSession = await CreateSessionAsync(connection, transaction, userId, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return createdSession;
    }

    public async Task<CreatedSession?> LoginAsync(
        string email, string password, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT TOP (2) u.user_id, credential.password_hash
            FROM app_users AS u
            INNER JOIN user_credentials AS credential ON credential.user_id = u.user_id
            WHERE lower(u.email) = lower(@email)
              AND u.status = 'active'
            ORDER BY u.user_id;
            """, connection);
        command.Parameters.AddWithValue("@email", email.Trim());
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        if (!await reader.ReadAsync(cancellationToken)) return null;
        var userId = reader.GetInt32(0);
        var passwordHash = reader.GetString(1);
        if (await reader.ReadAsync(cancellationToken) || !VerifyPassword(password, passwordHash))
            return null;
        await reader.CloseAsync();
        return await CreateSessionAsync(connection, null, userId, cancellationToken);
    }

    public async Task<AuthenticatedUser?> GetSessionAsync(string? token, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(token)) return null;
        var tokenHash = HashToken(token);
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT u.user_id, u.company_id, u.client_id, u.full_name, u.email,
                   p.profile_id, p.name, COALESCE(permission_codes.codes, '')
            FROM auth_sessions AS session
            INNER JOIN app_users AS u ON u.user_id = session.user_id
            LEFT JOIN access_profiles AS p ON p.profile_id = u.profile_id
            OUTER APPLY (
                SELECT STRING_AGG(distinct_permission.code, ',') AS codes
                FROM (
                    SELECT profile_permission_code.code
                    FROM profile_permissions AS profile_permission
                    INNER JOIN permissions AS profile_permission_code
                        ON profile_permission_code.permission_id = profile_permission.permission_id
                    WHERE u.client_id IS NULL
                      AND profile_permission.profile_id = p.profile_id
                    UNION
                    SELECT client_permission_code.code
                    FROM client_user_permissions AS client_permission
                    INNER JOIN permissions AS client_permission_code
                        ON client_permission_code.permission_id = client_permission.permission_id
                    WHERE u.client_id IS NOT NULL
                      AND client_permission.user_id = u.user_id
                ) AS distinct_permission
            ) AS permission_codes
            WHERE session.token_hash = @tokenHash
              AND session.expires_at > SYSUTCDATETIME()
              AND u.status = 'active';
            """, connection);
        command.Parameters.AddWithValue("@tokenHash", tokenHash);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        if (!await reader.ReadAsync(cancellationToken)) return null;
        return new AuthenticatedUser(
            reader.GetInt32(0),
            reader.GetInt32(1),
            reader.IsDBNull(2) ? null : reader.GetInt32(2),
            reader.GetString(3),
            reader.GetString(4),
            reader.IsDBNull(5) ? null : reader.GetInt32(5),
            reader.IsDBNull(6) ? null : reader.GetString(6),
            reader.GetString(7).Split(',', StringSplitOptions.RemoveEmptyEntries));
    }

    public async Task LogoutAsync(string? token, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(token)) return;
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand(
            "DELETE FROM auth_sessions WHERE token_hash = @tokenHash;", connection);
        command.Parameters.AddWithValue("@tokenHash", HashToken(token));
        await command.ExecuteNonQueryAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<CompanyUserResponse>> GetCompanyUsersAsync(
        int companyId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT u.user_id, u.full_name, u.email, u.status, p.profile_id, p.name,
                   u.last_activity_at, u.created_at
            FROM app_users AS u
            LEFT JOIN access_profiles AS p ON p.profile_id = u.profile_id
            WHERE u.company_id = @companyId AND u.client_id IS NULL
            ORDER BY u.full_name;
            """, connection);
        command.Parameters.AddWithValue("@companyId", companyId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        var users = new List<CompanyUserResponse>();
        while (await reader.ReadAsync(cancellationToken))
            users.Add(new CompanyUserResponse(
                reader.GetInt32(0), reader.GetString(1), reader.GetString(2),
                reader.GetString(3), reader.GetInt32(4), reader.GetString(5),
                ReadNullableDateTimeOffset(reader, 6), ReadDateTimeOffset(reader, 7)));
        return users;
    }

    public async Task<IReadOnlyList<AccessProfileResponse>> GetProfilesAsync(
        int companyId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT p.profile_id, p.name, p.description, COALESCE(permission_codes.codes, '')
            FROM access_profiles AS p
            OUTER APPLY (
                SELECT STRING_AGG(distinct_permission.code, ',') AS codes
                FROM (
                    SELECT DISTINCT permission.code
                    FROM profile_permissions AS profile_permission
                    INNER JOIN permissions AS permission
                        ON permission.permission_id = profile_permission.permission_id
                    WHERE profile_permission.profile_id = p.profile_id
                ) AS distinct_permission
            ) AS permission_codes
            WHERE p.company_id = @companyId AND p.name <> 'Client portal'
            ORDER BY p.name;
            """, connection);
        command.Parameters.AddWithValue("@companyId", companyId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        var profiles = new List<AccessProfileResponse>();
        while (await reader.ReadAsync(cancellationToken))
            profiles.Add(new AccessProfileResponse(
                reader.GetInt32(0), reader.GetString(1), reader.GetString(2),
                reader.GetString(3).Split(',', StringSplitOptions.RemoveEmptyEntries)));
        return profiles;
    }

    public Task<IReadOnlyList<PermissionResponse>> GetPermissionsAsync(CancellationToken cancellationToken) =>
        Task.FromResult<IReadOnlyList<PermissionResponse>>(PermissionCatalog);

    public async Task<CompanyUserResponse> CreateCompanyUserAsync(
        int companyId, CreateCompanyUserRequest request, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await EnsureEmailIsAvailableAsync(connection, transaction, request.Email, 0, cancellationToken);
        await EnsureProfileAsync(connection, transaction, companyId, request.ProfileId, cancellationToken);
        int userId;
        await using (var command = new SqlCommand("""
            INSERT INTO app_users (company_id, profile_id, full_name, email, status)
            OUTPUT INSERTED.user_id
            VALUES (@companyId, @profileId, @name, @email, 'active');
            """, connection, transaction))
        {
            command.Parameters.AddWithValue("@companyId", companyId);
            command.Parameters.AddWithValue("@profileId", request.ProfileId);
            command.Parameters.AddWithValue("@name", request.FullName.Trim());
            command.Parameters.AddWithValue("@email", request.Email.Trim());
            userId = (int)(await command.ExecuteScalarAsync(cancellationToken))!;
        }
        await InsertPasswordAsync(connection, transaction, userId, request.Password, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return (await GetCompanyUserAsync(companyId, userId, cancellationToken))!;
    }

    public async Task<RegisteredCompanyResponse> CreateChildCompanyAsync(
        int parentCompanyId, CompanyRegistrationRequest request, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await using (var duplicateCompanyCommand = new SqlCommand("""
            SELECT CAST(CASE WHEN EXISTS (
                SELECT 1 FROM companies
                WHERE LOWER(LTRIM(RTRIM(name))) = LOWER(LTRIM(RTRIM(@name)))
                   OR (@taxNumber <> ''
                       AND tax_number IS NOT NULL
                       AND UPPER(LTRIM(RTRIM(tax_number))) = UPPER(LTRIM(RTRIM(@taxNumber))))
            ) THEN 1 ELSE 0 END AS bit);
            """, connection, transaction))
        {
            duplicateCompanyCommand.Parameters.AddWithValue("@name", request.Name.Trim());
            duplicateCompanyCommand.Parameters.AddWithValue("@taxNumber", request.TaxNumber?.Trim() ?? "");
            if ((bool)(await duplicateCompanyCommand.ExecuteScalarAsync(cancellationToken))!)
                throw new DuplicateCompanyException();
        }
        await EnsureEmailIsAvailableAsync(
            connection, transaction, request.AdminEmail, 0, cancellationToken);

        int companyId;
        DateTime createdAt;
        await using (var companyCommand = new SqlCommand("""
            INSERT INTO companies (parent_company_id, name, tax_number, email, phone)
            OUTPUT INSERTED.company_id, INSERTED.created_at
            VALUES (@parentCompanyId, @name, NULLIF(@taxNumber, ''), NULLIF(@email, ''), NULLIF(@phone, ''));
            """, connection, transaction))
        {
            companyCommand.Parameters.AddWithValue("@parentCompanyId", parentCompanyId);
            companyCommand.Parameters.AddWithValue("@name", request.Name.Trim());
            companyCommand.Parameters.AddWithValue("@taxNumber", request.TaxNumber?.Trim() ?? "");
            companyCommand.Parameters.AddWithValue("@email", request.Email?.Trim() ?? "");
            companyCommand.Parameters.AddWithValue("@phone", request.Phone?.Trim() ?? "");
            await using var reader = await companyCommand.ExecuteReaderAsync(cancellationToken);
            await reader.ReadAsync(cancellationToken);
            companyId = reader.GetInt32(0);
            createdAt = reader.GetDateTime(1);
        }

        var masterProfileId = await InsertProfileAsync(
            connection, transaction, companyId, "Master", "Full control over all company modules.",
            AllCompanyPermissions, cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Administrator", "Full access to all company modules.",
            AllCompanyPermissions, cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Gestora", "Manage billing, clients, and reports.",
            [
                "dashboard.view", "invoices.view", "invoices.manage", "clients.view", "clients.manage",
                "companies.view", "products.view", "products.manage", "payments.view", "payments.manage",
                "subscriptions.view", "subscriptions.manage", "logistics.view", "agt.view", "reports.view",
                "history.view", "workflows.view", "workflows.manage", "users.view", "users.manage",
                "profiles.manage", "client_users.view", "client_users.manage"
            ], cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Contabilista", "Manage invoices and view client records.",
            [
                "dashboard.view", "invoices.view", "invoices.manage", "clients.view",
                "products.view", "payments.view", "reports.view"
            ], cancellationToken);
        await InsertProfileAsync(
            connection, transaction, companyId, "Client portal", "Read-only access to the client's own records.",
            ["portal.view"], cancellationToken);

        int adminUserId;
        await using (var userCommand = new SqlCommand("""
            INSERT INTO app_users (company_id, profile_id, full_name, email, status)
            OUTPUT INSERTED.user_id
            VALUES (@companyId, @profileId, @fullName, @email, 'active');
            """, connection, transaction))
        {
            userCommand.Parameters.AddWithValue("@companyId", companyId);
            userCommand.Parameters.AddWithValue("@profileId", masterProfileId);
            userCommand.Parameters.AddWithValue("@fullName", request.AdminFullName.Trim());
            userCommand.Parameters.AddWithValue("@email", request.AdminEmail.Trim());
            adminUserId = (int)(await userCommand.ExecuteScalarAsync(cancellationToken))!;
        }
        await InsertPasswordAsync(
            connection, transaction, adminUserId, request.AdminPassword, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return new RegisteredCompanyResponse(
            companyId, parentCompanyId, request.Name.Trim(), request.TaxNumber?.Trim(),
            request.Email?.Trim(), request.Phone?.Trim(), createdAt);
    }

    public async Task<CompanyUserResponse?> UpdateCompanyUserAsync(
        int companyId, int userId, UpdateCompanyUserRequest request, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await EnsureEmailIsAvailableAsync(connection, transaction, request.Email, userId, cancellationToken);
        await EnsureProfileAsync(connection, transaction, companyId, request.ProfileId, cancellationToken);
        await using (var command = new SqlCommand("""
            UPDATE app_users
            SET full_name = @name, email = @email, profile_id = @profileId, updated_at = SYSUTCDATETIME()
            WHERE user_id = @userId AND company_id = @companyId AND client_id IS NULL;
            """, connection, transaction))
        {
            command.Parameters.AddWithValue("@name", request.FullName.Trim());
            command.Parameters.AddWithValue("@email", request.Email.Trim());
            command.Parameters.AddWithValue("@profileId", request.ProfileId);
            command.Parameters.AddWithValue("@userId", userId);
            command.Parameters.AddWithValue("@companyId", companyId);
            if (await command.ExecuteNonQueryAsync(cancellationToken) == 0)
                return await RollbackAndReturnNullAsync<CompanyUserResponse>(transaction, cancellationToken);
        }
        if (!string.IsNullOrEmpty(request.Password))
        {
            await using var passwordCommand = new SqlCommand("""
                IF EXISTS (SELECT 1 FROM user_credentials WHERE user_id = @userId)
                    UPDATE user_credentials
                    SET password_hash = @passwordHash, changed_at = SYSUTCDATETIME()
                    WHERE user_id = @userId;
                ELSE
                    INSERT INTO user_credentials (user_id, password_hash, changed_at)
                    VALUES (@userId, @passwordHash, SYSUTCDATETIME());
                """, connection, transaction);
            passwordCommand.Parameters.AddWithValue("@userId", userId);
            passwordCommand.Parameters.AddWithValue("@passwordHash", HashPassword(request.Password));
            await passwordCommand.ExecuteNonQueryAsync(cancellationToken);
            await using var revokeCommand = new SqlCommand(
                "DELETE FROM auth_sessions WHERE user_id = @userId;", connection, transaction);
            revokeCommand.Parameters.AddWithValue("@userId", userId);
            await revokeCommand.ExecuteNonQueryAsync(cancellationToken);
        }
        await EnsureCompanyManagerExistsAsync(connection, transaction, companyId, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return await GetCompanyUserAsync(companyId, userId, cancellationToken);
    }

    public async Task<bool> DeleteCompanyUserAsync(
        int companyId, int userId, int actorUserId, CancellationToken cancellationToken)
    {
        if (userId == actorUserId)
            throw new AccountConflictException("You cannot delete the account currently in use.");
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            DELETE FROM app_users
            WHERE user_id = @userId AND company_id = @companyId AND client_id IS NULL;
            """, connection, transaction);
        command.Parameters.AddWithValue("@userId", userId);
        command.Parameters.AddWithValue("@companyId", companyId);
        if (await command.ExecuteNonQueryAsync(cancellationToken) == 0) return false;
        await EnsureCompanyManagerExistsAsync(connection, transaction, companyId, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return true;
    }

    public async Task<AccessProfileResponse> CreateProfileAsync(
        int companyId, SaveAccessProfileRequest request, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        var profileId = await InsertProfileAsync(
            connection, transaction, companyId, request.Name.Trim(), request.Description.Trim(),
            request.Permissions, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return (await GetProfileAsync(companyId, profileId, cancellationToken))!;
    }

    public async Task<AccessProfileResponse?> UpdateProfileAsync(
        int companyId, int profileId, SaveAccessProfileRequest request, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await using (var command = new SqlCommand("""
            UPDATE access_profiles
            SET name = @name, description = @description, updated_at = SYSUTCDATETIME()
            WHERE profile_id = @profileId AND company_id = @companyId AND name <> 'Client portal';
            """, connection, transaction))
        {
            command.Parameters.AddWithValue("@name", request.Name.Trim());
            command.Parameters.AddWithValue("@description", request.Description.Trim());
            command.Parameters.AddWithValue("@profileId", profileId);
            command.Parameters.AddWithValue("@companyId", companyId);
            if (await command.ExecuteNonQueryAsync(cancellationToken) == 0)
                return await RollbackAndReturnNullAsync<AccessProfileResponse>(transaction, cancellationToken);
        }
        await ReplaceProfilePermissionsAsync(
            connection, transaction, profileId, request.Permissions, cancellationToken);
        await EnsureCompanyManagerExistsAsync(connection, transaction, companyId, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return await GetProfileAsync(companyId, profileId, cancellationToken);
    }

    public async Task<bool> DeleteProfileAsync(
        int companyId, int profileId, int? replacementProfileId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        if (replacementProfileId is not null)
        {
            if (replacementProfileId == profileId)
                throw new ArgumentException("Choose a different replacement profile.");
            await EnsureProfileAsync(connection, transaction, companyId, replacementProfileId.Value, cancellationToken);
            await using var reassignCommand = new SqlCommand("""
                UPDATE app_users
                SET profile_id = @replacementId, updated_at = SYSUTCDATETIME()
                WHERE company_id = @companyId AND client_id IS NULL AND profile_id = @profileId;
                """, connection, transaction);
            reassignCommand.Parameters.AddWithValue("@replacementId", replacementProfileId.Value);
            reassignCommand.Parameters.AddWithValue("@companyId", companyId);
            reassignCommand.Parameters.AddWithValue("@profileId", profileId);
            await reassignCommand.ExecuteNonQueryAsync(cancellationToken);
        }
        else
        {
            await using var assignedCommand = new SqlCommand(
                """
                SELECT CAST(CASE WHEN EXISTS (
                    SELECT 1 FROM app_users
                    WHERE company_id = @companyId AND client_id IS NULL AND profile_id = @profileId
                ) THEN 1 ELSE 0 END AS bit);
                """,
                connection, transaction);
            assignedCommand.Parameters.AddWithValue("@companyId", companyId);
            assignedCommand.Parameters.AddWithValue("@profileId", profileId);
            if ((bool)(await assignedCommand.ExecuteScalarAsync(cancellationToken))!)
                throw new AccountConflictException("This profile is assigned to users and requires a replacement.");
        }

        await using var deleteCommand = new SqlCommand("""
            DELETE FROM access_profiles
            WHERE profile_id = @profileId AND company_id = @companyId AND name <> 'Client portal';
            """, connection, transaction);
        deleteCommand.Parameters.AddWithValue("@profileId", profileId);
        deleteCommand.Parameters.AddWithValue("@companyId", companyId);
        var deleted = await deleteCommand.ExecuteNonQueryAsync(cancellationToken) > 0;
        if (deleted)
            await EnsureCompanyManagerExistsAsync(connection, transaction, companyId, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return deleted;
    }

    public async Task<IReadOnlyList<ClientOptionResponse>> GetClientsForUsersAsync(
        int companyId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT client_id, name
            FROM clients
            WHERE company_id = @companyId
            ORDER BY name;
            """, connection);
        command.Parameters.AddWithValue("@companyId", companyId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        var clients = new List<ClientOptionResponse>();
        while (await reader.ReadAsync(cancellationToken))
            clients.Add(new ClientOptionResponse(reader.GetInt32(0), reader.GetString(1)));
        return clients;
    }

    public async Task<IReadOnlyList<ClientUserResponse>> GetClientUsersAsync(
        int companyId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT u.user_id, u.full_name, u.email, u.personal_tax_number, u.status,
                   c.client_id, c.name, u.created_at,
                   COALESCE(client_permissions.codes, '')
            FROM app_users AS u
            INNER JOIN clients AS c ON c.client_id = u.client_id
            OUTER APPLY (
                SELECT STRING_AGG(distinct_permission.code, ',') AS codes
                FROM (
                    SELECT DISTINCT permission.code
                    FROM client_user_permissions AS client_permission
                    INNER JOIN permissions AS permission
                        ON permission.permission_id = client_permission.permission_id
                    WHERE client_permission.user_id = u.user_id
                ) AS distinct_permission
            ) AS client_permissions
            WHERE u.company_id = @companyId AND u.client_id IS NOT NULL
            ORDER BY c.name, u.full_name;
            """, connection);
        command.Parameters.AddWithValue("@companyId", companyId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        var users = new List<ClientUserResponse>();
        while (await reader.ReadAsync(cancellationToken))
            users.Add(new ClientUserResponse(
                reader.GetInt32(0), reader.GetString(1), reader.GetString(2), NullableString(reader, 3),
                reader.GetString(4), reader.GetInt32(5), reader.GetString(6),
                ReadDateTimeOffset(reader, 7), reader.GetString(8).Split(',', StringSplitOptions.RemoveEmptyEntries)));
        return users;
    }

    public Task<IReadOnlyList<ClientUserPermissionResponse>> GetClientUserPermissionsAsync(
        CancellationToken cancellationToken) =>
        Task.FromResult<IReadOnlyList<ClientUserPermissionResponse>>(ClientUserPermissionCatalog);

    public async Task<ClientUserDetailResponse?> GetClientUserAsync(
        int companyId, int userId, CancellationToken cancellationToken)
    {
        var user = (await GetClientUsersAsync(companyId, cancellationToken))
            .FirstOrDefault(candidate => candidate.Id == userId);
        if (user is null) return null;

        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var clientCommand = new SqlCommand("""
            SELECT email, phone, tax_number, city, address
            FROM clients
            WHERE client_id = @clientId AND company_id = @companyId;
            """, connection);
        clientCommand.Parameters.AddWithValue("@clientId", user.ClientId);
        clientCommand.Parameters.AddWithValue("@companyId", companyId);
        await using var clientReader = await clientCommand.ExecuteReaderAsync(cancellationToken);
        if (!await clientReader.ReadAsync(cancellationToken)) return null;
        var client = new ClientUserClientResponse(
            user.ClientName, NullableString(clientReader, 0), NullableString(clientReader, 1),
            NullableString(clientReader, 2), NullableString(clientReader, 3), NullableString(clientReader, 4));
        await clientReader.CloseAsync();

        var subscriptions = new List<ClientSubscriptionResponse>();
        await using (var command = new SqlCommand("""
            SELECT TOP (100) subscription_id, name, amount, currency, billing_interval, status,
                   started_at, next_billing_at, ended_at
            FROM subscriptions
            WHERE client_id = @clientId
            ORDER BY created_at DESC, subscription_id DESC;
            """, connection))
        {
            command.Parameters.AddWithValue("@clientId", user.ClientId);
            await using var reader = await command.ExecuteReaderAsync(cancellationToken);
            while (await reader.ReadAsync(cancellationToken))
                subscriptions.Add(new ClientSubscriptionResponse(
                    reader.GetInt32(0), reader.GetString(1), reader.GetDecimal(2),
                    reader.GetString(3).Trim(), reader.GetString(4), reader.GetString(5),
                    DateOnly.FromDateTime(reader.GetDateTime(6)),
                    reader.IsDBNull(7) ? null : DateOnly.FromDateTime(reader.GetDateTime(7)),
                    reader.IsDBNull(8) ? null : DateOnly.FromDateTime(reader.GetDateTime(8))));
        }

        var payments = new List<ClientPaymentResponse>();
        await using (var command = new SqlCommand("""
            SELECT TOP (100) payment.payment_id, invoice.invoice_number, subscription.name,
                   payment.amount, payment.currency, payment.method, payment.reference,
                   payment.status, payment.paid_at, payment.created_at
            FROM payments AS payment
            LEFT JOIN invoices AS invoice ON invoice.invoice_id = payment.invoice_id
            LEFT JOIN subscriptions AS subscription ON subscription.subscription_id = payment.subscription_id
            WHERE payment.client_id = @clientId
            ORDER BY payment.created_at DESC, payment.payment_id DESC;
            """, connection))
        {
            command.Parameters.AddWithValue("@clientId", user.ClientId);
            await using var reader = await command.ExecuteReaderAsync(cancellationToken);
            while (await reader.ReadAsync(cancellationToken))
                payments.Add(new ClientPaymentResponse(
                    reader.GetInt32(0), NullableString(reader, 1), NullableString(reader, 2),
                    reader.GetDecimal(3), reader.GetString(4).Trim(), NullableString(reader, 5),
                    NullableString(reader, 6), reader.GetString(7),
                    ReadNullableDateTimeOffset(reader, 8), ReadDateTimeOffset(reader, 9)));
        }

        var portal = await GetClientPortalAsync(
            new AuthenticatedUser(user.Id, companyId, user.ClientId, user.FullName, user.Email,
                null, null, user.Permissions),
            cancellationToken);
        return portal is null
            ? null
            : new ClientUserDetailResponse(
                user, client, portal.Invoices, subscriptions, payments);
    }

    public async Task<ClientUserDetailResponse?> GetClientWorkspaceAsync(
        AuthenticatedUser user, CancellationToken cancellationToken)
    {
        if (user.ClientId is null) return null;
        var detail = await GetClientUserAsync(user.CompanyId, user.Id, cancellationToken);
        if (detail is null) return null;
        var permissions = user.Permissions.ToHashSet(StringComparer.Ordinal);
        var canViewInvoices = permissions.Overlaps(["invoices.view", "portal.view"]);
        var canViewClientDetails = permissions.Overlaps(
            ["clients.view", "clients.manage", "portal.view"]);
        return detail with
        {
            Client = canViewClientDetails
                ? detail.Client
                : detail.Client with { Email = null, Phone = null, TaxNumber = null, City = null, Address = null },
            Invoices = canViewInvoices ? detail.Invoices : [],
            Subscriptions = permissions.Contains("subscriptions.view") ? detail.Subscriptions : [],
            Payments = permissions.Contains("payments.view") ? detail.Payments : []
        };
    }

    public async Task<bool> UpdateClientWorkspaceAsync(
        AuthenticatedUser user, UpdateClientProfileRequest request, CancellationToken cancellationToken)
    {
        if (user.ClientId is null) return false;
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            UPDATE clients
            SET email = @email, phone = @phone, tax_number = @taxNumber,
                city = @city, address = @address
            WHERE client_id = @clientId AND company_id = @companyId;
            """, connection);
        command.Parameters.AddWithValue("@clientId", user.ClientId.Value);
        command.Parameters.AddWithValue("@companyId", user.CompanyId);
        AddNullable(command, "email", SqlDbType.NVarChar, request.Email);
        AddNullable(command, "phone", SqlDbType.NVarChar, request.Phone);
        AddNullable(command, "taxNumber", SqlDbType.NVarChar, request.TaxNumber);
        AddNullable(command, "city", SqlDbType.NVarChar, request.City);
        AddNullable(command, "address", SqlDbType.NVarChar, request.Address);
        return await command.ExecuteNonQueryAsync(cancellationToken) > 0;
    }

    public async Task<ClientUserResponse> CreateClientUserAsync(
        int companyId, CreateClientUserRequest request, CancellationToken cancellationToken)
    {
        ValidateClientUserPermissionCodes(request.Permissions);
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await EnsureEmailIsAvailableAsync(connection, transaction, request.Email, 0, cancellationToken);
        await using var clientCommand = new SqlCommand("""
            SELECT c.name
            FROM clients AS c
            WHERE c.client_id = @clientId AND c.company_id = @companyId;
            """, connection, transaction);
        clientCommand.Parameters.AddWithValue("@clientId", request.ClientId);
        clientCommand.Parameters.AddWithValue("@companyId", companyId);
        await using var clientReader = await clientCommand.ExecuteReaderAsync(cancellationToken);
        if (!await clientReader.ReadAsync(cancellationToken))
            throw new ArgumentException("The selected client is not available for this company.");
        var clientName = clientReader.GetString(0);
        await clientReader.CloseAsync();

        int userId;
        DateTimeOffset createdAt;
        await using (var command = new SqlCommand("""
            INSERT INTO app_users
                (company_id, client_id, full_name, email, personal_tax_number, status)
            OUTPUT INSERTED.user_id, INSERTED.created_at
            VALUES (@companyId, @clientId, @name, @email, @personalTaxNumber, 'active');
            """, connection, transaction))
        {
            command.Parameters.AddWithValue("@companyId", companyId);
            command.Parameters.AddWithValue("@clientId", request.ClientId);
            command.Parameters.AddWithValue("@name", request.FullName.Trim());
            command.Parameters.AddWithValue("@email", request.Email.Trim());
            AddNullable(command, "personalTaxNumber", SqlDbType.NVarChar, request.PersonalTaxNumber);
            await using var reader = await command.ExecuteReaderAsync(cancellationToken);
            await reader.ReadAsync(cancellationToken);
            userId = reader.GetInt32(0);
            createdAt = ReadDateTimeOffset(reader, 1);
        }
        await InsertPasswordAsync(connection, transaction, userId, request.Password, cancellationToken);
        await ReplaceClientUserPermissionsAsync(
            connection, transaction, userId, request.Permissions, cancellationToken);
        await transaction.CommitAsync(cancellationToken);
        return new ClientUserResponse(
            userId, request.FullName.Trim(), request.Email.Trim(), request.PersonalTaxNumber, "active",
            request.ClientId, clientName, createdAt, request.Permissions.Distinct().ToArray());
    }

    public async Task<ClientUserResponse?> UpdateClientUserAsync(
        int companyId, int userId, UpdateClientUserRequest request, CancellationToken cancellationToken)
    {
        ValidateClientUserPermissionCodes(request.Permissions);
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(cancellationToken);
        await EnsureEmailIsAvailableAsync(connection, transaction, request.Email, userId, cancellationToken);
        await using (var command = new SqlCommand("""
            UPDATE app_users
            SET client_id = @clientId, full_name = @fullName, email = @email,
                personal_tax_number = @personalTaxNumber,
                status = @status, updated_at = SYSUTCDATETIME()
            WHERE user_id = @userId AND company_id = @companyId AND client_id IS NOT NULL
              AND EXISTS (
                  SELECT 1 FROM clients AS c
                  WHERE c.client_id = @clientId AND c.company_id = @companyId
              );
            """, connection, transaction))
        {
            command.Parameters.AddWithValue("@userId", userId);
            command.Parameters.AddWithValue("@companyId", companyId);
            command.Parameters.AddWithValue("@clientId", request.ClientId);
            command.Parameters.AddWithValue("@fullName", request.FullName.Trim());
            command.Parameters.AddWithValue("@email", request.Email.Trim());
            AddNullable(command, "personalTaxNumber", SqlDbType.NVarChar, request.PersonalTaxNumber);
            command.Parameters.AddWithValue("@status", request.Status);
            if (await command.ExecuteNonQueryAsync(cancellationToken) == 0)
            {
                await transaction.RollbackAsync(cancellationToken);
                return null;
            }
        }
        await ReplaceClientUserPermissionsAsync(
            connection, transaction, userId, request.Permissions, cancellationToken);
        if (!string.IsNullOrEmpty(request.Password))
        {
            await using var command = new SqlCommand("""
                IF EXISTS (SELECT 1 FROM user_credentials WHERE user_id = @userId)
                    UPDATE user_credentials
                    SET password_hash = @passwordHash, changed_at = SYSUTCDATETIME()
                    WHERE user_id = @userId;
                ELSE
                    INSERT INTO user_credentials (user_id, password_hash, changed_at)
                    VALUES (@userId, @passwordHash, SYSUTCDATETIME());
                """, connection, transaction);
            command.Parameters.AddWithValue("@userId", userId);
            command.Parameters.AddWithValue("@passwordHash", HashPassword(request.Password));
            await command.ExecuteNonQueryAsync(cancellationToken);
        }
        if (request.Status != "active" || !string.IsNullOrEmpty(request.Password))
        {
            await using var revokeCommand = new SqlCommand(
                "DELETE FROM auth_sessions WHERE user_id = @userId;", connection, transaction);
            revokeCommand.Parameters.AddWithValue("@userId", userId);
            await revokeCommand.ExecuteNonQueryAsync(cancellationToken);
        }
        await transaction.CommitAsync(cancellationToken);
        return (await GetClientUsersAsync(companyId, cancellationToken))
            .FirstOrDefault(candidate => candidate.Id == userId);
    }

    public async Task<bool> DeleteClientUserAsync(
        int companyId, int userId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            DELETE FROM app_users
            WHERE user_id = @userId AND company_id = @companyId AND client_id IS NOT NULL;
            """, connection);
        command.Parameters.AddWithValue("@userId", userId);
        command.Parameters.AddWithValue("@companyId", companyId);
        return await command.ExecuteNonQueryAsync(cancellationToken) > 0;
    }

    public async Task<ClientPortalResponse?> GetClientPortalAsync(
        AuthenticatedUser user, CancellationToken cancellationToken)
    {
        if (user.ClientId is null) return null;
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT c.name, c.email, c.phone, c.tax_number
            FROM clients AS c
            WHERE c.client_id = @clientId AND c.company_id = @companyId;
            """, connection);
        command.Parameters.AddWithValue("@clientId", user.ClientId.Value);
        command.Parameters.AddWithValue("@companyId", user.CompanyId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        if (!await reader.ReadAsync(cancellationToken)) return null;
        var client = new ClientPortalClientResponse(
            reader.GetString(0), NullableString(reader, 1), NullableString(reader, 2), NullableString(reader, 3));
        await reader.CloseAsync();

        await using var invoiceCommand = new SqlCommand("""
            SELECT TOP (100) invoice_id, invoice_number, issue_date, due_date, status, currency, total
            FROM invoices
            WHERE client_id = @clientId AND company_id = @companyId
            ORDER BY issue_date DESC, invoice_id DESC;
            """, connection);
        invoiceCommand.Parameters.AddWithValue("@clientId", user.ClientId.Value);
        invoiceCommand.Parameters.AddWithValue("@companyId", user.CompanyId);
        await using var invoiceReader = await invoiceCommand.ExecuteReaderAsync(cancellationToken);
        var invoices = new List<ClientPortalInvoiceResponse>();
        while (await invoiceReader.ReadAsync(cancellationToken))
            invoices.Add(new ClientPortalInvoiceResponse(
                invoiceReader.GetInt32(0), invoiceReader.GetString(1),
                DateOnly.FromDateTime(invoiceReader.GetDateTime(2)),
                DateOnly.FromDateTime(invoiceReader.GetDateTime(3)),
                invoiceReader.GetString(4), invoiceReader.GetString(5).Trim(),
                invoiceReader.GetDecimal(6)));
        return new ClientPortalResponse(user.FullName, user.Email, client, invoices);
    }

    private async Task<CompanyUserResponse?> GetCompanyUserAsync(
        int companyId, int userId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT u.user_id, u.full_name, u.email, u.status, p.profile_id, p.name,
                   u.last_activity_at, u.created_at
            FROM app_users AS u
            INNER JOIN access_profiles AS p ON p.profile_id = u.profile_id
            WHERE u.user_id = @userId AND u.company_id = @companyId AND u.client_id IS NULL;
            """, connection);
        command.Parameters.AddWithValue("@userId", userId);
        command.Parameters.AddWithValue("@companyId", companyId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        return await reader.ReadAsync(cancellationToken)
            ? new CompanyUserResponse(
                reader.GetInt32(0), reader.GetString(1), reader.GetString(2),
                reader.GetString(3), reader.GetInt32(4), reader.GetString(5),
                ReadNullableDateTimeOffset(reader, 6), ReadDateTimeOffset(reader, 7))
            : null;
    }

    private async Task<AccessProfileResponse?> GetProfileAsync(
        int companyId, int profileId, CancellationToken cancellationToken)
    {
        await using var connection = await OpenConnectionAsync(cancellationToken);
        await using var command = new SqlCommand("""
            SELECT p.profile_id, p.name, p.description, COALESCE(permission_codes.codes, '')
            FROM access_profiles AS p
            OUTER APPLY (
                SELECT STRING_AGG(distinct_permission.code, ',') AS codes
                FROM (
                    SELECT DISTINCT permission.code
                    FROM profile_permissions AS profile_permission
                    INNER JOIN permissions AS permission
                        ON permission.permission_id = profile_permission.permission_id
                    WHERE profile_permission.profile_id = p.profile_id
                ) AS distinct_permission
            ) AS permission_codes
            WHERE p.company_id = @companyId AND p.profile_id = @profileId;
            """, connection);
        command.Parameters.AddWithValue("@companyId", companyId);
        command.Parameters.AddWithValue("@profileId", profileId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        return await reader.ReadAsync(cancellationToken)
            ? new AccessProfileResponse(
                reader.GetInt32(0), reader.GetString(1), reader.GetString(2),
                reader.GetString(3).Split(',', StringSplitOptions.RemoveEmptyEntries))
            : null;
    }

    private async Task<int> InsertProfileAsync(
        SqlConnection connection,
        SqlTransaction transaction,
        int companyId,
        string name,
        string description,
        IReadOnlyCollection<string> permissionCodes,
        CancellationToken cancellationToken)
    {
        ValidatePermissionCodes(permissionCodes);
        int profileId;
        await using (var command = new SqlCommand("""
            INSERT INTO access_profiles (company_id, name, description)
            OUTPUT INSERTED.profile_id
            VALUES (@companyId, @name, @description);
            """, connection, transaction))
        {
            command.Parameters.AddWithValue("@companyId", companyId);
            command.Parameters.AddWithValue("@name", name);
            command.Parameters.AddWithValue("@description", description);
            profileId = (int)(await command.ExecuteScalarAsync(cancellationToken))!;
        }
        await ReplaceProfilePermissionsAsync(
            connection, transaction, profileId, permissionCodes, cancellationToken);
        return profileId;
    }

    private static async Task ReplaceProfilePermissionsAsync(
        SqlConnection connection,
        SqlTransaction transaction,
        int profileId,
        IReadOnlyCollection<string> permissionCodes,
        CancellationToken cancellationToken)
    {
        ValidatePermissionCodes(permissionCodes);
        await using (var deleteCommand = new SqlCommand(
            "DELETE FROM profile_permissions WHERE profile_id = @profileId;",
            connection, transaction))
        {
            deleteCommand.Parameters.AddWithValue("@profileId", profileId);
            await deleteCommand.ExecuteNonQueryAsync(cancellationToken);
        }
        if (permissionCodes.Count == 0) return;
        await using var command = new SqlCommand("""
            INSERT INTO profile_permissions (profile_id, permission_id)
            SELECT @profileId, permission_id
            FROM permissions
            WHERE code IN (SELECT value FROM STRING_SPLIT(@codes, ','));
            """, connection, transaction);
        command.Parameters.AddWithValue("@profileId", profileId);
        command.Parameters.AddWithValue(
            "@codes", string.Join(',', permissionCodes.Distinct(StringComparer.Ordinal)));
        await command.ExecuteNonQueryAsync(cancellationToken);
    }

    private static async Task EnsureProfileAsync(
        SqlConnection connection,
        SqlTransaction transaction,
        int companyId,
        int profileId,
        CancellationToken cancellationToken)
    {
        await using var command = new SqlCommand("""
            SELECT CAST(CASE WHEN EXISTS (
                SELECT 1 FROM access_profiles
                WHERE company_id = @companyId AND profile_id = @profileId
                  AND name <> 'Client portal'
            ) THEN 1 ELSE 0 END AS bit);
            """, connection, transaction);
        command.Parameters.AddWithValue("@companyId", companyId);
        command.Parameters.AddWithValue("@profileId", profileId);
        if (!(bool)(await command.ExecuteScalarAsync(cancellationToken))!)
            throw new ArgumentException("The selected profile is not available for this company.");
    }

    private static async Task EnsureEmailIsAvailableAsync(
        SqlConnection connection,
        SqlTransaction transaction,
        string email,
        int excludedUserId,
        CancellationToken cancellationToken)
    {
        await using var command = new SqlCommand("""
            SELECT CAST(CASE WHEN EXISTS (
                SELECT 1 FROM app_users
                WHERE LOWER(email) = LOWER(@email)
                  AND user_id <> @excludedUserId
            ) THEN 1 ELSE 0 END AS bit);
            """, connection, transaction);
        command.Parameters.AddWithValue("@email", email.Trim());
        command.Parameters.AddWithValue("@excludedUserId", excludedUserId);
        if (!(bool)(await command.ExecuteScalarAsync(cancellationToken))!)
            return;
        throw new DuplicateUserEmailException();
    }

    private static async Task EnsureCompanyManagerExistsAsync(
        SqlConnection connection,
        SqlTransaction transaction,
        int companyId,
        CancellationToken cancellationToken)
    {
        await using var command = new SqlCommand("""
            SELECT CAST(CASE WHEN EXISTS (
                SELECT 1
                FROM app_users AS u
                INNER JOIN profile_permissions AS manager_permission
                    ON manager_permission.profile_id = u.profile_id
                INNER JOIN permissions AS manager_code
                    ON manager_code.permission_id = manager_permission.permission_id
                WHERE u.company_id = @companyId
                  AND u.client_id IS NULL
                  AND u.status = 'active'
                  AND manager_code.code IN ('users.manage', 'profiles.manage')
                GROUP BY u.user_id
                HAVING count(DISTINCT manager_code.code) = 2
            ) THEN 1 ELSE 0 END AS bit);
            """, connection, transaction);
        command.Parameters.AddWithValue("@companyId", companyId);
        if (!(bool)(await command.ExecuteScalarAsync(cancellationToken))!)
            throw new AccountConflictException("Keep at least one active company user with user and profile management permissions.");
    }

    private static void ValidatePermissionCodes(IReadOnlyCollection<string> codes)
    {
        var availableCodes = PermissionCatalog.Select(permission => permission.Code)
            .ToHashSet(StringComparer.Ordinal);
        if (codes.Any(code => !availableCodes.Contains(code)))
            throw new ArgumentException("One or more permission codes are not recognized.");
    }

    private static void ValidateClientUserPermissionCodes(IReadOnlyCollection<string> codes)
    {
        if (codes.Count == 0 || codes.Any(code => !ClientUserPermissionCodes.Contains(code)))
            throw new ArgumentException("Select at least one valid client application permission.");
    }

    private async Task ReplaceClientUserPermissionsAsync(
        SqlConnection connection,
        SqlTransaction transaction,
        int userId,
        IReadOnlyCollection<string> permissionCodes,
        CancellationToken cancellationToken)
    {
        await using (var deleteCommand = new SqlCommand(
            "DELETE FROM client_user_permissions WHERE user_id = @userId;",
            connection, transaction))
        {
            deleteCommand.Parameters.AddWithValue("@userId", userId);
            await deleteCommand.ExecuteNonQueryAsync(cancellationToken);
        }

        foreach (var code in permissionCodes.Distinct(StringComparer.Ordinal))
        {
            await using var insertCommand = new SqlCommand("""
                INSERT INTO client_user_permissions (user_id, permission_id)
                SELECT @userId, permission_id FROM permissions WHERE code = @code;
                """, connection, transaction);
            insertCommand.Parameters.AddWithValue("@userId", userId);
            insertCommand.Parameters.AddWithValue("@code", code);
            await insertCommand.ExecuteNonQueryAsync(cancellationToken);
        }
    }

    private async Task InsertPasswordAsync(
        SqlConnection connection,
        SqlTransaction transaction,
        int userId,
        string password,
        CancellationToken cancellationToken)
    {
        await using var command = new SqlCommand("""
            INSERT INTO user_credentials (user_id, password_hash)
            VALUES (@userId, @passwordHash);
            """, connection, transaction);
        command.Parameters.AddWithValue("@userId", userId);
        command.Parameters.AddWithValue("@passwordHash", HashPassword(password));
        await command.ExecuteNonQueryAsync(cancellationToken);
    }

    private async Task<CreatedSession> CreateSessionAsync(
        SqlConnection connection,
        SqlTransaction? transaction,
        int userId,
        CancellationToken cancellationToken)
    {
        var token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32))
            .TrimEnd('=').Replace('+', '-').Replace('/', '_');
        var expiresAt = DateTimeOffset.UtcNow.AddHours(12);
        await using (var command = new SqlCommand("""
            INSERT INTO auth_sessions (token_hash, user_id, expires_at)
            VALUES (@tokenHash, @userId, @expiresAt);
            """, connection, transaction))
        {
            command.Parameters.AddWithValue("@tokenHash", HashToken(token));
            command.Parameters.AddWithValue("@userId", userId);
            command.Parameters.AddWithValue("@expiresAt", expiresAt.UtcDateTime);
            await command.ExecuteNonQueryAsync(cancellationToken);
        }
        await using (var activityCommand = new SqlCommand("""
            UPDATE app_users
            SET last_activity_at = SYSUTCDATETIME(), updated_at = SYSUTCDATETIME()
            WHERE user_id = @userId;
            DELETE FROM auth_sessions WHERE expires_at <= SYSUTCDATETIME();
            """, connection, transaction))
        {
            activityCommand.Parameters.AddWithValue("@userId", userId);
            await activityCommand.ExecuteNonQueryAsync(cancellationToken);
        }
        var user = await GetUserByIdAsync(connection, transaction, userId, cancellationToken);
        return new CreatedSession(token, expiresAt, user);
    }

    private static async Task<AuthenticatedUser> GetUserByIdAsync(
        SqlConnection connection,
        SqlTransaction? transaction,
        int userId,
        CancellationToken cancellationToken)
    {
        await using var command = new SqlCommand("""
            SELECT u.user_id, u.company_id, u.client_id, u.full_name, u.email,
                   p.profile_id, p.name, COALESCE(permission_codes.codes, '')
            FROM app_users AS u
            LEFT JOIN access_profiles AS p ON p.profile_id = u.profile_id
            OUTER APPLY (
                SELECT STRING_AGG(distinct_permission.code, ',') AS codes
                FROM (
                    SELECT profile_permission_code.code
                    FROM profile_permissions AS profile_permission
                    INNER JOIN permissions AS profile_permission_code
                        ON profile_permission_code.permission_id = profile_permission.permission_id
                    WHERE u.client_id IS NULL
                      AND profile_permission.profile_id = p.profile_id
                    UNION
                    SELECT client_permission_code.code
                    FROM client_user_permissions AS client_permission
                    INNER JOIN permissions AS client_permission_code
                        ON client_permission_code.permission_id = client_permission.permission_id
                    WHERE u.client_id IS NOT NULL
                      AND client_permission.user_id = u.user_id
                ) AS distinct_permission
            ) AS permission_codes
            WHERE u.user_id = @userId
            ;
            """, connection, transaction);
        command.Parameters.AddWithValue("@userId", userId);
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        await reader.ReadAsync(cancellationToken);
        return new AuthenticatedUser(
            reader.GetInt32(0), reader.GetInt32(1),
            reader.IsDBNull(2) ? null : reader.GetInt32(2),
            reader.GetString(3), reader.GetString(4),
            reader.IsDBNull(5) ? null : reader.GetInt32(5),
            reader.IsDBNull(6) ? null : reader.GetString(6),
            reader.GetString(7).Split(',', StringSplitOptions.RemoveEmptyEntries));
    }

    private static async Task<T?> RollbackAndReturnNullAsync<T>(
        SqlTransaction transaction, CancellationToken cancellationToken) where T : class
    {
        await transaction.RollbackAsync(cancellationToken);
        return null;
    }

    private async Task<SqlConnection> OpenConnectionAsync(CancellationToken cancellationToken)
    {
        var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync(cancellationToken);
        return connection;
    }

    private static string HashPassword(string password)
    {
        const int iterations = 310_000;
        var salt = RandomNumberGenerator.GetBytes(16);
        var hash = Rfc2898DeriveBytes.Pbkdf2(
            password, salt, iterations, HashAlgorithmName.SHA256, 32);
        return $"pbkdf2-sha256${iterations}${Convert.ToBase64String(salt)}${Convert.ToBase64String(hash)}";
    }

    private static bool VerifyPassword(string password, string storedHash)
    {
        var parts = storedHash.Split('$');
        if (parts.Length != 4
            || parts[0] != "pbkdf2-sha256"
            || !int.TryParse(parts[1], out var iterations)
            || iterations is < 100_000 or > 1_000_000)
            return false;
        try
        {
            var salt = Convert.FromBase64String(parts[2]);
            var expected = Convert.FromBase64String(parts[3]);
            var actual = Rfc2898DeriveBytes.Pbkdf2(
                password, salt, iterations, HashAlgorithmName.SHA256, expected.Length);
            return CryptographicOperations.FixedTimeEquals(actual, expected);
        }
        catch (FormatException)
        {
            return false;
        }
    }

    private static string HashToken(string token) =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));

    private static DateTimeOffset ReadDateTimeOffset(SqlDataReader reader, int ordinal) =>
        new(DateTime.SpecifyKind(reader.GetDateTime(ordinal), DateTimeKind.Utc));

    private static DateTimeOffset? ReadNullableDateTimeOffset(SqlDataReader reader, int ordinal) =>
        reader.IsDBNull(ordinal) ? null : ReadDateTimeOffset(reader, ordinal);

    private static string? NullableString(SqlDataReader reader, int ordinal) =>
        reader.IsDBNull(ordinal) ? null : reader.GetString(ordinal);

    private static void AddNullable(
        SqlCommand command, string name, SqlDbType type, string? value)
    {
        var parameter = command.Parameters.Add(name, type);
        parameter.Value = value is null ? DBNull.Value : value;
    }
}

public sealed class AccountConflictException(string message) : Exception(message)
{
}

public sealed class DuplicateCompanyException : Exception
{
    public DuplicateCompanyException() : base("A company with this name or tax number already exists.")
    {
    }
}

public sealed class DuplicateUserEmailException : Exception
{
    public DuplicateUserEmailException() : base("A user with this email already exists.")
    {
    }
}

public sealed record CompanyRegistrationRequest(
    string Name, string? TaxNumber, string? Email, string? Phone,
    string AdminFullName, string AdminEmail, string AdminPassword);

public sealed record RegisteredCompanyResponse(
    int Id, int? ParentCompanyId, string Name, string? TaxNumber,
    string? Email, string? Phone, DateTime CreatedAt);

/// <summary>Initial company and administrator credentials for the one-time setup.</summary>
public sealed record BootstrapRequest(string CompanyName, string FullName, string Email, string Password);

/// <summary>Credentials submitted to sign in.</summary>
public sealed record LoginRequest(string? Email, string? Password);

/// <summary>Response returned after a successful sign-in.</summary>
public sealed record CreatedSession(string Token, DateTimeOffset ExpiresAt, AuthenticatedUser User);

/// <summary>Authenticated user identity and effective permissions.</summary>
public sealed record AuthenticatedUser(
    int Id, int CompanyId, int? ClientId, string FullName, string Email,
    int? ProfileId, string? ProfileName, string[] Permissions);

/// <summary>Company user returned by the user administration API.</summary>
public sealed record CompanyUserResponse(
    int Id, string FullName, string Email, string Status, int ProfileId, string ProfileName,
    DateTimeOffset? LastActivityAt, DateTimeOffset CreatedAt);

/// <summary>Request to create a company user account.</summary>
public sealed record CreateCompanyUserRequest(
    string FullName, string Email, string Password, int ProfileId);

/// <summary>Request to update a company user account.</summary>
public sealed record UpdateCompanyUserRequest(
    string FullName, string Email, string? Password, int ProfileId);

/// <summary>Access profile and its granted permissions.</summary>
public sealed record AccessProfileResponse(
    int Id, string Name, string Description, string[] Permissions);

/// <summary>Request to create or update an access profile.</summary>
public sealed record SaveAccessProfileRequest(
    string Name, string Description, string[] Permissions);

/// <summary>Permission that may be granted to an access profile.</summary>
public sealed record PermissionResponse(string Code, string Description);

/// <summary>Client available for creating a client portal user.</summary>
public sealed record ClientOptionResponse(int Id, string Name);

/// <summary>Client portal user returned by the user administration API.</summary>
public sealed record ClientUserResponse(
    int Id, string FullName, string Email, string? PersonalTaxNumber, string Status,
    int ClientId, string ClientName,
    DateTimeOffset CreatedAt, string[] Permissions);

/// <summary>Request to create a client portal user account.</summary>
public sealed record CreateClientUserRequest(
    int ClientId, string FullName, string Email, string Password,
    string? PersonalTaxNumber, string[] Permissions);

/// <summary>Request to update a client application user account.</summary>
public sealed record UpdateClientUserRequest(
    int ClientId, string FullName, string Email, string? PersonalTaxNumber, string? Password,
    string Status, string[] Permissions);

/// <summary>Permission available to an individual client application account.</summary>
public sealed record ClientUserPermissionResponse(string Code, string Description);

/// <summary>Client and billing information linked to a client application account.</summary>
public sealed record ClientUserDetailResponse(
    ClientUserResponse User,
    ClientUserClientResponse Client,
    IReadOnlyList<ClientPortalInvoiceResponse> Invoices,
    IReadOnlyList<ClientSubscriptionResponse> Subscriptions,
    IReadOnlyList<ClientPaymentResponse> Payments);

public sealed record UpdateClientProfileRequest(
    string? Email, string? Phone, string? TaxNumber, string? City, string? Address);

public sealed record ClientUserClientResponse(
    string Name, string? Email, string? Phone, string? TaxNumber, string? City, string? Address);

public sealed record ClientSubscriptionResponse(
    int Id, string Name, decimal Amount, string Currency, string BillingInterval, string Status,
    DateOnly StartedAt, DateOnly? NextBillingAt, DateOnly? EndedAt);

public sealed record ClientPaymentResponse(
    int Id, string? InvoiceNumber, string? SubscriptionName, decimal Amount, string Currency,
    string? Method, string? Reference, string Status, DateTimeOffset? PaidAt, DateTimeOffset CreatedAt);

/// <summary>Client identity and invoices visible to the signed-in client.</summary>
public sealed record ClientPortalResponse(
    string FullName, string Email, ClientPortalClientResponse Client,
    IReadOnlyList<ClientPortalInvoiceResponse> Invoices);

/// <summary>Client's own business details in the portal.</summary>
public sealed record ClientPortalClientResponse(
    string Name, string? Email, string? Phone, string? TaxNumber);

/// <summary>Invoice that belongs to the signed-in client.</summary>
public sealed record ClientPortalInvoiceResponse(
    int Id, string InvoiceNumber, DateOnly IssueDate, DateOnly DueDate,
    string Status, string Currency, decimal Total);
