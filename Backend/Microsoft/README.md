# Finora API — Microsoft SQL Server

This is a separate SQL Server version of the Finora ASP.NET Core API. It uses
`Microsoft.Data.SqlClient` and its own SQL Server schema; it does not change the PostgreSQL
backend in `Backend/`.

## Requirements

- .NET 10 SDK
- Microsoft SQL Server 2019 or later
- A SQL Server database and login with permission to create/use the schema

On Windows, the Microsoft backend defaults to the local SQL Server instance, the `finora` database,
and Windows Integrated Authentication. No SQL login password is stored in the repository. For a
different server or authentication method, override the connection string through user secrets or
the process environment. For example, on Linux or macOS:

```bash
export ConnectionStrings__Finora='Server=localhost,1433;Database=finora_db;User Id=finora_user;Password=YOUR_LOCAL_PASSWORD;Encrypt=True;TrustServerCertificate=True'
```

For Windows integrated authentication, use a connection string appropriate for the installed SQL
Server and `Microsoft.Data.SqlClient` platform support.

Create the database, then execute `schema.sql` against it using SQL Server Management Studio,
Azure Data Studio, or `sqlcmd`. For the local Windows SQL Server default instance:

```bash
sqlcmd -S localhost -E -C -Q "IF DB_ID(N'finora') IS NULL CREATE DATABASE [finora];"
sqlcmd -S localhost -E -C -d finora -b -i Backend/Microsoft/schema.sql
```

The schema creates Finora tables, constraints, indexes, and permission records. It does not drop
existing tables or data. `-C` trusts the local SQL Server certificate; use a trusted certificate
instead when connecting to a non-local server.

## Run

From the repository root:

```bash
dotnet restore Backend/Microsoft/Finora.Microsoft.Api.csproj
dotnet build Backend/Microsoft/Finora.Microsoft.Api.csproj --no-restore
dotnet run --project Backend/Microsoft/Finora.Microsoft.Api.csproj
```

The API listens on `http://localhost:3002`, leaving the PostgreSQL version on port `3001`.
It serves the existing application under `/Admin`, `/Assets`, and `/Login`, and the repository
root `Index.html` at `/Index.html`. The SQL Server readiness endpoint is
`GET /api/v1/health/ready`; Swagger UI is available at `/swagger`.

Configure a random bootstrap key of at least 32 characters in the API process environment before
creating the first administrator:

```bash
export Bootstrap__Key="$(openssl rand -base64 48)"
dotnet run --project Backend/Microsoft/Finora.Microsoft.Api.csproj
```

For local Windows development, keep the bootstrap key in .NET user secrets rather than in the
repository, and run the API in the Development environment so it loads that secret:

```powershell
dotnet user-secrets init --project Backend/Microsoft/Finora.Microsoft.Api.csproj
dotnet user-secrets set "Bootstrap:Key" "<random value of at least 32 characters>" --project Backend/Microsoft/Finora.Microsoft.Api.csproj
$env:ASPNETCORE_ENVIRONMENT = "Development"
dotnet run --project Backend/Microsoft/Finora.Microsoft.Api.csproj
```

The login page exposes first-administrator setup only while no company or user exists. Setup is
restricted to loopback requests. Remove the bootstrap secret after setup with
`dotnet user-secrets remove "Bootstrap:Key" --project Backend/Microsoft/Finora.Microsoft.Api.csproj`.
Initial administrator setup is restricted to loopback requests.

### Optional private-LAN HTTPS

The same LAN certificate setup can enable this API on the selected private IPv4 address. Generate
the certificate from the repository root using the address assigned to the API computer:

```bash
bash Backend/setup-lan-https.sh 172.20.10.9
```

Import only `~/.config/finora/lan-certs/finora-root-ca.crt` as a trusted root on each client
device. Do not copy `finora-root-ca.key` or `finora-server.key` to client devices. Follow the
Windows, Android, or iPhone/iPad trust-store steps in `Backend/README.md`.

Load the generated settings and run the SQL Server API:

```bash
set -a
. "$HOME/.config/finora/lan.env"
set +a
dotnet run --project Backend/Microsoft/Finora.Microsoft.Api.csproj
```

Set `ConnectionStrings__Finora` and `Bootstrap__Key` separately in the process environment or
user secrets. With a trusted certificate, open `https://172.20.10.9:3002/Index.html`. The LAN
listener binds only the configured private IPv4 address; SQL Server itself does not need to be
exposed to the LAN.

For an always-on user service, keep the SQL Server connection string in a private environment file
outside the repository (permissions `600`) at `~/.config/finora/microsoft-api.env`. Then publish
and enable the provided user-level service:

```bash
dotnet publish Backend/Microsoft/Finora.Microsoft.Api.csproj -c Release \
  -o Backend/Microsoft/bin/Release/net10.0/publish
install -D -m 644 Backend/Microsoft/finora-microsoft-api.service \
  "$HOME/.config/systemd/user/finora-microsoft-api.service"
systemctl --user daemon-reload
systemctl --user enable --now finora-microsoft-api.service
```

The service also reads the shared `~/.config/finora/lan.env` generated by the certificate setup.
Do not enable it until the SQL Server connection string is configured.
