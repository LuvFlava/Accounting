const portalFeedback = document.getElementById("portalWorkspaceFeedback");
const portalInvoiceRows = document.getElementById("portalInvoiceRows");
const portalSubscriptionRows = document.getElementById("portalSubscriptionRows");
const portalPaymentRows = document.getElementById("portalPaymentRows");
const portalClientForm = document.getElementById("portalClientForm");
const portalDateFormatter = new Intl.DateTimeFormat(document.documentElement.lang || "pt-AO", {
    dateStyle: "medium",
});
const portalCurrencyFormatter = (currency) => new Intl.NumberFormat(
    document.documentElement.lang || "pt-AO",
    { style: "currency", currency },
);

function hasPermission(permission) {
    const permissions = window.finoraAuth?.user?.permissions || [];
    return permissions.includes(permission)
        || (permission.endsWith(".view")
            && permissions.includes(`${permission.slice(0, -5)}.manage`));
}

function formatPortalDate(value) {
    if (!value) return "—";
    const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
        ? new Date(`${value}T00:00:00`)
        : new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : portalDateFormatter.format(date);
}

function makePortalCell(value) {
    const cell = document.createElement("td");
    cell.textContent = value || "—";
    return cell;
}

function renderRows(target, rows, emptyMessage, columns) {
    if (!rows.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = columns;
        cell.textContent = emptyMessage;
        row.append(cell);
        target.replaceChildren(row);
        return;
    }
    target.replaceChildren(...rows);
}

function renderClientDetails(client) {
    const values = [
        ["E-mail", client.email],
        ["Telefone", client.phone],
        ["NIF", client.taxNumber],
        ["Cidade", client.city],
        ["Endereço", client.address],
    ];
    const details = [];
    values.forEach(([label, value]) => {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = value || "—";
        details.push(term, description);
    });
    document.getElementById("portalClientDetails").replaceChildren(...details);
}

function renderInvoices(invoices) {
    const rows = invoices.map((invoice) => {
        const row = document.createElement("tr");
        row.append(
            makePortalCell(invoice.invoiceNumber),
            makePortalCell(formatPortalDate(invoice.issueDate)),
            makePortalCell(formatPortalDate(invoice.dueDate)),
            makePortalCell(window.finoraTranslate?.(invoice.status) || invoice.status),
            makePortalCell(portalCurrencyFormatter(invoice.currency).format(invoice.total)),
        );
        return row;
    });
    renderRows(portalInvoiceRows, rows, "Ainda não existem facturas.", 5);
}

function renderSubscriptions(subscriptions) {
    const rows = subscriptions.map((subscription) => {
        const row = document.createElement("tr");
        row.append(
            makePortalCell(subscription.name),
            makePortalCell(subscription.status),
            makePortalCell(subscription.billingInterval),
            makePortalCell(formatPortalDate(subscription.startedAt)),
            makePortalCell(formatPortalDate(subscription.nextBillingAt)),
            makePortalCell(portalCurrencyFormatter(subscription.currency).format(subscription.amount)),
        );
        return row;
    });
    renderRows(portalSubscriptionRows, rows, "Ainda não existem subscrições.", 6);
}

function renderPayments(payments) {
    const rows = payments.map((payment) => {
        const row = document.createElement("tr");
        row.append(
            makePortalCell(formatPortalDate(payment.paidAt || payment.createdAt)),
            makePortalCell(payment.reference || payment.invoiceNumber || payment.subscriptionName),
            makePortalCell(payment.status),
            makePortalCell(payment.method),
            makePortalCell(portalCurrencyFormatter(payment.currency).format(payment.amount)),
        );
        return row;
    });
    renderRows(portalPaymentRows, rows, "Ainda não existem pagamentos.", 5);
}

async function loadClientWorkspace() {
    const response = await window.finoraApi.request("/client-workspace");
    const workspace = response.data;
    const { user, client, invoices, subscriptions, payments } = workspace;
    document.getElementById("portalUserName").textContent = user.fullName;
    document.getElementById("portalClientName").textContent = client.name;
    document.getElementById("portalContact").textContent =
        [client.email, client.phone].filter(Boolean).join(" · ");

    const canViewClient = hasPermission("clients.view") || hasPermission("portal.view");
    const canManageClient = hasPermission("clients.manage");
    const canViewInvoices = hasPermission("invoices.view") || hasPermission("portal.view");
    const canViewSubscriptions = hasPermission("subscriptions.view");
    const canViewPayments = hasPermission("payments.view");
    document.getElementById("portalSummary").hidden = !hasPermission("dashboard.view");
    document.getElementById("portalInvoiceCount").textContent = String(invoices.length);
    document.getElementById("portalSubscriptionCount").textContent = String(subscriptions.length);
    document.getElementById("portalPaymentCount").textContent = String(payments.length);

    const clientSection = document.getElementById("portalClientSection");
    clientSection.hidden = !canViewClient && !canManageClient;
    portalClientForm.hidden = !canManageClient;
    document.getElementById("portalClientDetails").hidden = canManageClient;
    document.getElementById("portalClientEmail").value = client.email || "";
    document.getElementById("portalClientPhone").value = client.phone || "";
    document.getElementById("portalClientTaxNumber").value = client.taxNumber || "";
    document.getElementById("portalClientCity").value = client.city || "";
    document.getElementById("portalClientAddress").value = client.address || "";
    renderClientDetails(client);

    document.getElementById("portalInvoicesSection").hidden = !canViewInvoices;
    document.getElementById("portalSubscriptionsSection").hidden = !canViewSubscriptions;
    document.getElementById("portalPaymentsSection").hidden = !canViewPayments;
    renderInvoices(invoices);
    renderSubscriptions(subscriptions);
    renderPayments(payments);
    portalFeedback.textContent = "";
    portalFeedback.classList.remove("is-error");
}

portalClientForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const request = Object.fromEntries(new FormData(portalClientForm));
    try {
        await window.finoraApi.request("/client-workspace/client", {
            method: "PUT",
            body: JSON.stringify(request),
        });
        await loadClientWorkspace();
        portalFeedback.textContent = "Os dados do cliente foram actualizados.";
        portalFeedback.classList.remove("is-error");
    } catch (error) {
        portalFeedback.textContent = window.finoraTranslate?.(error.message) || error.message;
        portalFeedback.classList.add("is-error");
    }
});

document.getElementById("portalSignOut").addEventListener("click", () => {
    window.finoraAuth.logout().catch((error) => {
        portalFeedback.textContent = window.finoraTranslate?.(error.message) || error.message;
        portalFeedback.classList.add("is-error");
    });
});

loadClientWorkspace().catch((error) => {
    portalFeedback.textContent = window.finoraTranslate?.(error.message) || error.message;
    portalFeedback.classList.add("is-error");
});
