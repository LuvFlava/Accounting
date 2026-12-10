SET QUOTED_IDENTIFIER ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

IF OBJECT_ID(N'dbo.companies', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.companies (
    company_id int IDENTITY(1,1) PRIMARY KEY,
    name nvarchar(200) NOT NULL UNIQUE,
    parent_company_id int NULL REFERENCES dbo.companies (company_id),
    tax_number nvarchar(50),
    email nvarchar(254),
    phone nvarchar(30),
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF COL_LENGTH(N'dbo.companies', N'parent_company_id') IS NULL
BEGIN
    ALTER TABLE dbo.companies ADD parent_company_id int NULL;
    ALTER TABLE dbo.companies
        ADD CONSTRAINT FK_companies_parent_company
        FOREIGN KEY (parent_company_id) REFERENCES dbo.companies (company_id);
END;

IF NOT EXISTS (
    SELECT 1 FROM sys.indexes
    WHERE object_id = OBJECT_ID(N'dbo.companies')
      AND name = N'IX_companies_parent_company_id'
)
    CREATE INDEX IX_companies_parent_company_id ON dbo.companies (parent_company_id);

IF OBJECT_ID(N'dbo.clients', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.clients (
    client_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int REFERENCES dbo.companies (company_id) ON DELETE SET NULL,
    name nvarchar(200) NOT NULL,
    email nvarchar(254),
    phone nvarchar(30),
    tax_number nvarchar(50),
    client_type nvarchar(20) NOT NULL CONSTRAINT DF_clients_client_type DEFAULT N'Particular',
    status nvarchar(20) NOT NULL CONSTRAINT DF_clients_status DEFAULT N'Activo',
    city nvarchar(100),
    address nvarchar(300),
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF COL_LENGTH(N'dbo.clients', N'client_type') IS NULL
    ALTER TABLE dbo.clients ADD client_type nvarchar(20) NOT NULL
        CONSTRAINT DF_clients_client_type DEFAULT N'Particular' WITH VALUES;
IF COL_LENGTH(N'dbo.clients', N'status') IS NULL
    ALTER TABLE dbo.clients ADD status nvarchar(20) NOT NULL
        CONSTRAINT DF_clients_status DEFAULT N'Activo' WITH VALUES;
IF COL_LENGTH(N'dbo.clients', N'city') IS NULL
    ALTER TABLE dbo.clients ADD city nvarchar(100) NULL;
IF COL_LENGTH(N'dbo.clients', N'address') IS NULL
    ALTER TABLE dbo.clients ADD address nvarchar(300) NULL;

IF OBJECT_ID(N'dbo.products', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.products (
    product_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int REFERENCES dbo.companies (company_id) ON DELETE SET NULL,
    name nvarchar(200) NOT NULL,
    description nvarchar(1000),
    unit_price decimal(18, 2) NOT NULL CHECK (unit_price >= 0),
    currency nchar(3) NOT NULL DEFAULT 'AOA',
    is_active bit NOT NULL DEFAULT 1,
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.invoices', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.invoices (
    invoice_id int IDENTITY(1,1) PRIMARY KEY,
    invoice_number nvarchar(50) NOT NULL UNIQUE,
    company_id int REFERENCES dbo.companies (company_id),
    client_id int NOT NULL REFERENCES dbo.clients (client_id),
    issue_date date NOT NULL,
    due_date date NOT NULL,
    status nvarchar(20) NOT NULL DEFAULT 'Pendente'
        CHECK (status IN ('Pago', 'Pendente', 'Vencido', 'Rascunho')),
    currency nchar(3) NOT NULL DEFAULT 'AOA',
    subtotal decimal(18, 2) NOT NULL,
    tax_rate decimal(5, 2) NOT NULL DEFAULT 0,
    discount decimal(18, 2) NOT NULL DEFAULT 0,
    total decimal(18, 2) NOT NULL,
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    CHECK (due_date >= issue_date),
    CHECK (subtotal >= 0 AND discount >= 0 AND total >= 0)
    );
END;

IF OBJECT_ID(N'dbo.invoice_items', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.invoice_items (
    invoice_item_id int IDENTITY(1,1) PRIMARY KEY,
    invoice_id int NOT NULL REFERENCES dbo.invoices (invoice_id) ON DELETE CASCADE,
    product_id int REFERENCES dbo.products (product_id),
    description nvarchar(500) NOT NULL,
    quantity decimal(18, 2) NOT NULL CHECK (quantity > 0),
    unit_price decimal(18, 2) NOT NULL CHECK (unit_price >= 0),
    line_total decimal(18, 2) NOT NULL
    );
END;

IF OBJECT_ID(N'dbo.access_profiles', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.access_profiles (
    profile_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int NOT NULL REFERENCES dbo.companies (company_id) ON DELETE NO ACTION,
    name nvarchar(100) NOT NULL,
    description nvarchar(1000),
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UNIQUE (company_id, name)
    );
END;

IF OBJECT_ID(N'dbo.permissions', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.permissions (
    permission_id int IDENTITY(1,1) PRIMARY KEY,
    code nvarchar(100) NOT NULL UNIQUE,
    description nvarchar(500) NOT NULL
    );
END;

IF OBJECT_ID(N'dbo.profile_permissions', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.profile_permissions (
    profile_id int NOT NULL REFERENCES dbo.access_profiles (profile_id) ON DELETE CASCADE,
    permission_id int NOT NULL REFERENCES dbo.permissions (permission_id) ON DELETE CASCADE,
    PRIMARY KEY (profile_id, permission_id)
    );
END;

IF OBJECT_ID(N'dbo.app_users', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.app_users (
    user_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int NOT NULL REFERENCES dbo.companies (company_id) ON DELETE NO ACTION,
    client_id int REFERENCES dbo.clients (client_id) ON DELETE CASCADE,
    profile_id int REFERENCES dbo.access_profiles (profile_id) ON DELETE SET NULL,
    full_name nvarchar(200) NOT NULL,
    email nvarchar(254) NOT NULL,
    personal_tax_number nvarchar(50),
    email_normalized AS LOWER(email) PERSISTED,
    status nvarchar(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'pending', 'inactive')),
    last_activity_at datetime2(7),
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UNIQUE (company_id, email)
    );
END;

IF COL_LENGTH(N'dbo.app_users', N'personal_tax_number') IS NULL
    ALTER TABLE dbo.app_users ADD personal_tax_number nvarchar(50) NULL;

IF OBJECT_ID(N'dbo.client_user_permissions', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.client_user_permissions (
        user_id int NOT NULL REFERENCES dbo.app_users (user_id) ON DELETE CASCADE,
        permission_id int NOT NULL REFERENCES dbo.permissions (permission_id) ON DELETE CASCADE,
        CONSTRAINT PK_client_user_permissions PRIMARY KEY (user_id, permission_id)
    );
END;

IF OBJECT_ID(N'dbo.user_credentials', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.user_credentials (
    user_id int PRIMARY KEY REFERENCES dbo.app_users (user_id) ON DELETE CASCADE,
    password_hash nvarchar(256) NOT NULL,
    changed_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.auth_sessions', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.auth_sessions (
    token_hash char(64) PRIMARY KEY,
    user_id int NOT NULL REFERENCES dbo.app_users (user_id) ON DELETE CASCADE,
    expires_at datetime2(7) NOT NULL,
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    last_seen_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.auth_sessions') AND name = N'ix_auth_sessions_expiration')
    CREATE INDEX ix_auth_sessions_expiration ON dbo.auth_sessions (expires_at);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.app_users') AND name = N'ix_app_users_email_ci')
    CREATE UNIQUE INDEX ix_app_users_email_ci ON dbo.app_users (email_normalized);

IF OBJECT_ID(N'dbo.user_invitations', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.user_invitations (
    invitation_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int NOT NULL REFERENCES dbo.companies (company_id) ON DELETE NO ACTION,
    profile_id int REFERENCES dbo.access_profiles (profile_id) ON DELETE SET NULL,
    email nvarchar(254) NOT NULL,
    email_normalized AS LOWER(email) PERSISTED,
    invited_by int REFERENCES dbo.app_users (user_id) ON DELETE SET NULL,
    status nvarchar(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'accepted', 'expired', 'revoked')),
    expires_at datetime2(7),
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    accepted_at datetime2(7)
    );
END;

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.user_invitations') AND name = N'ix_user_invitations_pending_email')
    CREATE UNIQUE INDEX ix_user_invitations_pending_email ON dbo.user_invitations (company_id, email_normalized)
    WHERE status = 'pending';

IF OBJECT_ID(N'dbo.user_preferences', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.user_preferences (
    user_id int PRIMARY KEY REFERENCES dbo.app_users (user_id) ON DELETE CASCADE,
    language_code nvarchar(10) NOT NULL DEFAULT 'pt-AO'
        CHECK (language_code IN ('pt-AO', 'en', 'fr', 'zh-CN')),
    theme nvarchar(10) NOT NULL DEFAULT 'light'
        CHECK (theme IN ('light', 'dark')),
    updated_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.history_events', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.history_events (
    history_id bigint IDENTITY(1,1) PRIMARY KEY,
    company_id int NOT NULL REFERENCES dbo.companies (company_id) ON DELETE CASCADE,
    actor_user_id int REFERENCES dbo.app_users (user_id) ON DELETE SET NULL,
    actor_name nvarchar(200) NOT NULL,
    action nvarchar(40) NOT NULL,
    resource_type nvarchar(60) NOT NULL,
    resource_id nvarchar(100),
    result nvarchar(20) NOT NULL CHECK (result = N'success'),
    occurred_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.history_events') AND name = N'ix_history_events_company_id')
    CREATE INDEX ix_history_events_company_id ON dbo.history_events (company_id, history_id DESC);

MERGE dbo.permissions AS target
USING (VALUES
    ('dashboard.view', 'View the dashboard'),
    ('invoices.view', 'View invoices'),
    ('invoices.manage', 'Create and manage invoices'),
    ('clients.view', 'View clients'),
    ('clients.manage', 'Create and manage clients'),
    ('companies.view', 'View company settings'),
    ('companies.manage', 'Manage company settings'),
    ('products.view', 'View products'),
    ('products.manage', 'Create and manage products'),
    ('payments.view', 'View payments'),
    ('payments.manage', 'Manage payments'),
    ('subscriptions.view', 'View subscriptions'),
    ('subscriptions.manage', 'Manage subscriptions'),
    ('logistics.view', 'View logistics'),
    ('logistics.manage', 'Manage logistics'),
    ('agt.view', 'View AGT submissions'),
    ('agt.manage', 'Manage AGT submissions'),
    ('reports.view', 'View reports'),
    ('history.view', 'View company activity history'),
    ('workflows.view', 'View workflows'),
    ('workflows.manage', 'Manage workflows'),
    ('users.view', 'View company users'),
    ('users.manage', 'Manage company users'),
    ('profiles.manage', 'Manage access profiles'),
    ('settings.view', 'View application settings'),
    ('client_users.view', 'View client portal users'),
    ('client_users.manage', 'Manage client portal users'),
    ('portal.view', 'View the client portal')) AS source(code, description)
ON target.code = source.code
WHEN NOT MATCHED THEN INSERT (code, description) VALUES (source.code, source.description);

INSERT INTO dbo.client_user_permissions (user_id, permission_id)
SELECT app_user.user_id, permission.permission_id
FROM dbo.app_users AS app_user
INNER JOIN dbo.profile_permissions AS profile_permission
    ON profile_permission.profile_id = app_user.profile_id
INNER JOIN dbo.permissions AS permission
    ON permission.permission_id = profile_permission.permission_id
WHERE app_user.client_id IS NOT NULL
  AND permission.code IN (
      N'dashboard.view', N'clients.view', N'invoices.view',
      N'payments.view', N'subscriptions.view', N'portal.view'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM dbo.client_user_permissions AS existing
      WHERE existing.user_id = app_user.user_id
        AND existing.permission_id = permission.permission_id
  );

UPDATE dbo.app_users
SET profile_id = NULL
WHERE client_id IS NOT NULL AND profile_id IS NOT NULL;

DELETE existing
FROM dbo.profile_permissions AS existing
INNER JOIN dbo.access_profiles AS profile ON profile.profile_id = existing.profile_id
INNER JOIN dbo.permissions AS permission ON permission.permission_id = existing.permission_id
WHERE profile.name = N'Gestora'
  AND permission.code = N'history.view';

INSERT INTO dbo.profile_permissions (profile_id, permission_id)
SELECT profile.profile_id, permission.permission_id
FROM dbo.access_profiles AS profile
CROSS JOIN dbo.permissions AS permission
WHERE profile.name IN (N'Master', N'Administrator')
  AND permission.code = N'history.view'
  AND NOT EXISTS (
      SELECT 1
      FROM dbo.profile_permissions AS existing
      WHERE existing.profile_id = profile.profile_id
        AND existing.permission_id = permission.permission_id
  );

IF OBJECT_ID(N'dbo.payments', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.payments (
    payment_id int IDENTITY(1,1) PRIMARY KEY,
    invoice_id int REFERENCES dbo.invoices (invoice_id) ON DELETE SET NULL,
    client_id int NOT NULL REFERENCES dbo.clients (client_id) ON DELETE NO ACTION,
    amount decimal(18, 2) NOT NULL CHECK (amount > 0),
    currency nchar(3) NOT NULL DEFAULT 'AOA',
    method nvarchar(40),
    reference nvarchar(100),
    status nvarchar(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
    paid_at datetime2(7),
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.subscriptions', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.subscriptions (
    subscription_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int REFERENCES dbo.companies (company_id) ON DELETE SET NULL,
    client_id int NOT NULL REFERENCES dbo.clients (client_id) ON DELETE NO ACTION,
    product_id int REFERENCES dbo.products (product_id) ON DELETE SET NULL,
    name nvarchar(200) NOT NULL,
    amount decimal(18, 2) NOT NULL CHECK (amount >= 0),
    currency nchar(3) NOT NULL DEFAULT 'AOA',
    billing_interval nvarchar(20) NOT NULL
        CHECK (billing_interval IN ('weekly', 'monthly', 'quarterly', 'yearly')),
    status nvarchar(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'paused', 'cancelled', 'expired')),
    started_at date NOT NULL DEFAULT (CONVERT(date, SYSUTCDATETIME())),
    next_billing_at date,
    ended_at date,
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    CHECK (ended_at IS NULL OR ended_at >= started_at)
    );
END;

IF COL_LENGTH(N'dbo.payments', N'subscription_id') IS NULL
    ALTER TABLE dbo.payments ADD subscription_id int NULL REFERENCES dbo.subscriptions (subscription_id) ON DELETE SET NULL;

IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = N'ck_payments_invoice_or_subscription')
    ALTER TABLE dbo.payments ADD CONSTRAINT ck_payments_invoice_or_subscription CHECK (invoice_id IS NOT NULL OR subscription_id IS NOT NULL);

IF OBJECT_ID(N'dbo.logistics_shipments', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.logistics_shipments (
    shipment_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int REFERENCES dbo.companies (company_id) ON DELETE SET NULL,
    invoice_id int REFERENCES dbo.invoices (invoice_id) ON DELETE SET NULL,
    client_id int REFERENCES dbo.clients (client_id) ON DELETE SET NULL,
    carrier nvarchar(120),
    tracking_number nvarchar(100),
    status nvarchar(30) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'preparing', 'shipped', 'in_transit', 'delivered', 'cancelled')),
    shipped_at datetime2(7),
    delivered_at datetime2(7),
    details nvarchar(max) NOT NULL DEFAULT N'{}',
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.agt_submissions', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.agt_submissions (
    submission_id int IDENTITY(1,1) PRIMARY KEY,
    company_id int REFERENCES dbo.companies (company_id) ON DELETE SET NULL,
    invoice_id int REFERENCES dbo.invoices (invoice_id) ON DELETE SET NULL,
    reference nvarchar(100),
    status nvarchar(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'submitted', 'accepted', 'rejected', 'failed')),
    request_payload nvarchar(max) NOT NULL DEFAULT N'{}',
    response_payload nvarchar(max) NOT NULL DEFAULT N'{}',
    submitted_at datetime2(7),
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.workflows', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workflows (
    workflow_id nvarchar(100) PRIMARY KEY,
    company_id int REFERENCES dbo.companies (company_id) ON DELETE SET NULL,
    created_by int REFERENCES dbo.app_users (user_id) ON DELETE SET NULL,
    name nvarchar(200) NOT NULL,
    description nvarchar(1000) NOT NULL DEFAULT '',
    trigger_type nvarchar(100) NOT NULL,
    condition nvarchar(max) NOT NULL DEFAULT N'{"type":"all"}',
    actions nvarchar(max) NOT NULL DEFAULT N'[]' CHECK (ISJSON(actions) = 1),
    diagram nvarchar(max) NOT NULL DEFAULT N'{"nodes":[],"edges":[]}'
        CHECK (ISJSON(diagram) = 1),
    processed_events nvarchar(max) NOT NULL DEFAULT N'[]'
        CHECK (ISJSON(processed_events) = 1),
    enabled bit NOT NULL DEFAULT 0,
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.workflow_nodes', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workflow_nodes (
    node_id nvarchar(100) NOT NULL,
    workflow_id nvarchar(100) NOT NULL REFERENCES dbo.workflows (workflow_id) ON DELETE NO ACTION,
    element_type nvarchar(40) NOT NULL CHECK (element_type IN (
        'start', 'intermediate', 'end', 'gateway', 'task', 'expanded-subprocess',
        'subprocess', 'data-object', 'data-store', 'participant', 'group',
        'user-task', 'service-task', 'business-rule-task', 'script-task',
        'exclusive-gateway', 'parallel-gateway', 'event-gateway', 'message-start',
        'timer-start', 'conditional-start', 'signal-start', 'message-catch',
        'message-throw', 'timer-catch', 'conditional-catch', 'link-catch',
        'link-throw', 'message-boundary', 'error-boundary', 'cancel-boundary',
        'signal-boundary', 'compensation-boundary', 'terminate-end', 'ocr-gateway'
    )),
    label nvarchar(200) NOT NULL,
    position_x int NOT NULL DEFAULT 0,
    position_y int NOT NULL DEFAULT 0,
    configuration nvarchar(max) NOT NULL DEFAULT N'{}',
    PRIMARY KEY (workflow_id, node_id)
    );
END;

IF OBJECT_ID(N'dbo.workflow_edges', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workflow_edges (
    edge_id bigint IDENTITY(1,1) PRIMARY KEY,
    workflow_id nvarchar(100) NOT NULL REFERENCES dbo.workflows (workflow_id) ON DELETE NO ACTION,
    source_node_id nvarchar(100) NOT NULL,
    target_node_id nvarchar(100) NOT NULL,
    label nvarchar(200),
    configuration nvarchar(max) NOT NULL DEFAULT N'{}',
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    FOREIGN KEY (workflow_id, source_node_id)
        REFERENCES dbo.workflow_nodes (workflow_id, node_id) ON DELETE NO ACTION,
    FOREIGN KEY (workflow_id, target_node_id)
        REFERENCES dbo.workflow_nodes (workflow_id, node_id) ON DELETE NO ACTION,
    CHECK (source_node_id <> target_node_id),
    UNIQUE (workflow_id, source_node_id, target_node_id)
    );
END;

IF OBJECT_ID(N'dbo.workflow_runs', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workflow_runs (
    run_id nvarchar(100) PRIMARY KEY,
    workflow_id nvarchar(100) REFERENCES dbo.workflows (workflow_id) ON DELETE SET NULL,
    workflow_name nvarchar(200) NOT NULL,
    trigger_type nvarchar(100) NOT NULL,
    event_payload nvarchar(max) NOT NULL DEFAULT N'{}',
    occurred_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    result nvarchar(1000) NOT NULL,
    is_test bit NOT NULL DEFAULT 0
    );
END;

IF OBJECT_ID(N'dbo.workflow_tasks', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workflow_tasks (
    task_id nvarchar(100) PRIMARY KEY,
    workflow_id nvarchar(100) REFERENCES dbo.workflows (workflow_id) ON DELETE SET NULL,
    run_id nvarchar(100) REFERENCES dbo.workflow_runs (run_id) ON DELETE SET NULL,
    workflow_name nvarchar(200) NOT NULL,
    title nvarchar(300) NOT NULL,
    detail nvarchar(1000) NOT NULL DEFAULT '',
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    completed_at datetime2(7),
    is_test bit NOT NULL DEFAULT 0
    );
END;

IF OBJECT_ID(N'dbo.notifications', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.notifications (
    notification_id nvarchar(100) PRIMARY KEY,
    user_id int REFERENCES dbo.app_users (user_id) ON DELETE CASCADE,
    workflow_id nvarchar(100) REFERENCES dbo.workflows (workflow_id) ON DELETE SET NULL,
    workflow_name nvarchar(200),
    message nvarchar(1000) NOT NULL,
    created_at datetime2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    read_at datetime2(7),
    is_test bit NOT NULL DEFAULT 0
    );
END;

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.invoices') AND name = N'ix_invoices_client_id_issue_date')
    CREATE INDEX ix_invoices_client_id_issue_date ON dbo.invoices (client_id, issue_date DESC);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.invoice_items') AND name = N'ix_invoice_items_invoice_id')
    CREATE INDEX ix_invoice_items_invoice_id ON dbo.invoice_items (invoice_id);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.clients') AND name = N'ix_clients_company_name')
    CREATE INDEX ix_clients_company_name ON dbo.clients (company_id, name);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.products') AND name = N'ix_products_company_name')
    CREATE INDEX ix_products_company_name ON dbo.products (company_id, name);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.app_users') AND name = N'ix_users_company_status')
    CREATE INDEX ix_users_company_status ON dbo.app_users (company_id, status);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.payments') AND name = N'ix_payments_client_created')
    CREATE INDEX ix_payments_client_created ON dbo.payments (client_id, created_at DESC);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.payments') AND name = N'ix_payments_subscription_created')
    CREATE INDEX ix_payments_subscription_created ON dbo.payments (subscription_id, created_at DESC);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.subscriptions') AND name = N'ix_subscriptions_status_next_billing')
    CREATE INDEX ix_subscriptions_status_next_billing ON dbo.subscriptions (status, next_billing_at);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.logistics_shipments') AND name = N'ix_shipments_status_created')
    CREATE INDEX ix_shipments_status_created ON dbo.logistics_shipments (status, created_at DESC);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.agt_submissions') AND name = N'ix_agt_submissions_invoice')
    CREATE INDEX ix_agt_submissions_invoice ON dbo.agt_submissions (invoice_id, created_at DESC);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.workflows') AND name = N'ix_workflows_company_enabled')
    CREATE INDEX ix_workflows_company_enabled ON dbo.workflows (company_id, enabled);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.workflow_runs') AND name = N'ix_workflow_runs_workflow_occurred')
    CREATE INDEX ix_workflow_runs_workflow_occurred ON dbo.workflow_runs (workflow_id, occurred_at DESC);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.workflow_tasks') AND name = N'ix_workflow_tasks_open')
    CREATE INDEX ix_workflow_tasks_open ON dbo.workflow_tasks (created_at DESC)
    WHERE completed_at IS NULL;

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID(N'dbo.notifications') AND name = N'ix_notifications_user_created')
    CREATE INDEX ix_notifications_user_created ON dbo.notifications (user_id, created_at DESC);

COMMIT TRANSACTION;
