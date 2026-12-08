# Finora Release Notes

**Release snapshot:** 30 November 2026  
**Repository:** LeandroM0t/Accounting

## Overview

Finora is now a database-backed accounting and invoicing application with separate
PostgreSQL and Microsoft SQL Server integrations, a responsive administrative
interface, client portal, user and profile permissions, invoice handling, workflow
tools, and optional secure access across a local network.

## What was delivered

### Authentication and account management

- Initial administrator bootstrap for a new company installation.
- Secure login, logout, session, password recovery, and first-login account flows.
- Employee accounts managed under user and permission profiles.
- Client portal accounts linked to a specific client record.
- Effective module permissions checked by the frontend and API.
- Opaque HttpOnly session cookies and same-site write-request protection.
- PBKDF2 password hashing for company, employee, and client accounts.
- Rate limiting for authentication and setup operations.

### Billing and client operations

- Client and company management screens.
- Product management.
- Invoice creation and invoice-item management.
- Invoice preview and PDF viewing.
- Invoice status and reporting views.
- Client portal for viewing client-scoped invoices and documents.
- Payment and subscription screens.
- AGT support page.

### Administrative area

- Billing dashboard and navigation.
- Facturation, clients, products, reports, payments, and subscriptions areas.
- User and permission administration.
- Client-user administration.
- Responsive controls and shared application styling.
- Department areas for accounting, logistics, and human resources.
- Logistics dashboard, operations, reports, and team views.

### Workflow automation

- Workflow list and creation interface.
- Visual workflow builder.
- Drag-and-drop workflow elements.
- Workflow grid and selected-element configuration.
- Workflow test/play controls.
- Browser-persisted workflow rules and workflow execution engine.

### Frontend applications

- Existing HTML/CSS/JavaScript administrative application.
- Independent Angular application scaffold and development setup.
- Shared authentication and API access helpers.
- Dark and light theme controls.
- Application language controls for Portuguese, English, French, and Chinese.

### PostgreSQL API

- ASP.NET Core API running on .NET 10.
- PostgreSQL schema and Npgsql database integration.
- Transactional invoice and invoice-item saving.
- Account, profile, permission, company, client, product, invoice, and portal APIs.
- Swagger and health endpoints.
- Optional LAN listener with HTTPS.
- User-level systemd service for automatic startup and restart.
- LAN certificate setup script and local-CA instructions.

### Microsoft SQL Server API

- Dedicated Microsoft SQL Server API project under `Backend/Microsoft`.
- SQL Server account and authentication services.
- Separate SQL Server schema.
- Optional HTTPS LAN listener on port 3002.
- Microsoft SQL Server setup and deployment documentation.

### Network and deployment support

- Localhost-only API mode by default.
- HTTPS access for approved devices on the selected private network.
- Firewall and trusted-certificate instructions.
- Locally configured database connection overrides.
- No database passwords or bootstrap secrets committed to source control.

## Interfaces and examples

### Sign-in experience

The login page presents a secure account entry point and explains where the signed-in
user can access the client or administrative area.

![Finora login page](images/login-screen.png)

### Brand identity

The Finora visual identity establishes a consistent mark and wordmark for the product.

![Finora brand guidelines](images/brand-guidelines.png)

### Product mark

The release uses the Finora logo across login, application, and browser surfaces.

![Finora logo](images/finora-logo.png)

## Main application areas

- **Dashboard:** Billing summary and operational overview.
- **Invoices:** Creation, preview, status, and PDF document viewing.
- **Clients:** Client records and linked users.
- **Products:** Product catalogue and billing data.
- **Payments:** Payment status and monitoring.
- **Subscriptions:** Subscription management.
- **Reports:** Operational and financial reporting views.
- **Workflow:** Visual automation for Finora events and actions.
- **Options:** User profiles and module permissions.
- **Departments:** Accounting, logistics, and human resources work areas.

## Release status

The core application and APIs are implemented. The database-backed modules can be
run locally or over an HTTPS LAN endpoint when configured with certificates and
trusted client devices. Several department pages are currently presented as
conceptual navigation and working-area layouts, and should be identified separately
from production-complete accounting workflows.

## Getting started

See [Backend/README.md](../Backend/README.md) for PostgreSQL setup, account
bootstrap, LAN HTTPS configuration, running the API, and deployment.
See [Frontend/README.md](../Frontend/README.md) for Angular setup and build
commands.
