const clientUserRows = document.getElementById("clientUserRows");
const clientUsersCount = document.getElementById("clientUsersCount");
const clientUsersFeedback = document.getElementById("clientUsersFeedback");
const clientUserSearch = document.getElementById("clientUserSearch");
const clientUserDialog = document.getElementById("clientUserDialog");
const clientUserDetailsDialog = document.getElementById("clientUserDetailsDialog");
const clientUserForm = document.getElementById("clientUserForm");
const clientUserClient = document.getElementById("clientUserClient");
const clientUserName = document.getElementById("clientUserName");
const clientUserTaxNumber = document.getElementById("clientUserTaxNumber");
const clientUserEmail = document.getElementById("clientUserEmail");
const clientUserPassword = document.getElementById("clientUserPassword");
const clientUserStatus = document.getElementById("clientUserStatus");
const clientUserPermissions = document.getElementById("clientUserPermissions");
const clientUserFormFeedback = document.getElementById("clientUserFormFeedback");
const clientUserDetailsFeedback = document.getElementById("clientUserDetailsFeedback");
const dateFormatter = new Intl.DateTimeFormat(document.documentElement.lang || "pt-AO", {
    dateStyle: "medium",
});
const currencyFormatter = (currency) => new Intl.NumberFormat(
    document.documentElement.lang || "pt-AO",
    { style: "currency", currency },
);
let clientUsers = [];
let clients = [];
let permissionOptions = [];
let editingUserId = null;
let selectedUserDetail = null;
const isDemoReadOnly = () => window.finoraAuth?.isDemo === true;
const canManageClientUsers = () =>
    !isDemoReadOnly()
    && window.finoraAuth?.user?.permissions?.includes("client_users.manage") === true;

function setFeedback(element, message, isError = false) {
    element.textContent = window.finoraTranslate?.(message) || message;
    element.classList.toggle("is-error", isError);
}

function formatDate(value) {
    if (!value) return "—";
    const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
        ? new Date(`${value}T00:00:00`)
        : new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : dateFormatter.format(date);
}

function makeCell(value) {
    const cell = document.createElement("td");
    cell.textContent = value || "—";
    return cell;
}

function permissionLabel(code) {
    return permissionOptions.find((permission) => permission.code === code)?.description || code;
}

function renderRegistrationChart() {
    const svg = document.getElementById("clientUserChart");
    const namespace = "http://www.w3.org/2000/svg";
    const months = [];
    const now = new Date();
    for (let offset = 5; offset >= 0; offset -= 1) {
        const month = new Date(now.getFullYear(), now.getMonth() - offset, 1);
        months.push({
            date: month,
            count: clientUsers.filter((user) => {
                const created = new Date(user.createdAt);
                return created.getFullYear() === month.getFullYear()
                    && created.getMonth() === month.getMonth();
            }).length,
        });
    }

    const maxCount = Math.max(1, ...months.map((month) => month.count));
    const chartWidth = 720;
    const baseline = 174;
    const barWidth = 52;
    const gap = 58;
    const firstX = 46;
    const elements = [];
    const axis = document.createElementNS(namespace, "line");
    axis.setAttribute("x1", "24");
    axis.setAttribute("x2", String(chartWidth - 18));
    axis.setAttribute("y1", String(baseline));
    axis.setAttribute("y2", String(baseline));
    axis.setAttribute("class", "chart-axis");
    elements.push(axis);

    months.forEach((month, index) => {
        const x = firstX + index * (barWidth + gap);
        const barHeight = month.count ? Math.max(8, (month.count / maxCount) * 112) : 0;
        const bar = document.createElementNS(namespace, "rect");
        bar.setAttribute("x", String(x));
        bar.setAttribute("y", String(baseline - barHeight));
        bar.setAttribute("width", String(barWidth));
        bar.setAttribute("height", String(barHeight));
        bar.setAttribute("rx", "6");
        bar.setAttribute("class", "chart-bar");
        elements.push(bar);

        const countLabel = document.createElementNS(namespace, "text");
        countLabel.setAttribute("x", String(x + barWidth / 2));
        countLabel.setAttribute("y", String(baseline - barHeight - 10));
        countLabel.setAttribute("text-anchor", "middle");
        countLabel.setAttribute("class", "chart-count");
        countLabel.textContent = String(month.count);
        elements.push(countLabel);

        const monthLabel = document.createElementNS(namespace, "text");
        monthLabel.setAttribute("x", String(x + barWidth / 2));
        monthLabel.setAttribute("y", "204");
        monthLabel.setAttribute("text-anchor", "middle");
        monthLabel.setAttribute("class", "chart-month");
        monthLabel.textContent = new Intl.DateTimeFormat(
            document.documentElement.lang || "pt-AO",
            { month: "short" },
        ).format(month.date);
        elements.push(monthLabel);
    });

    svg.replaceChildren(...elements);
    svg.setAttribute(
        "aria-label",
        `Registos nos últimos seis meses: ${months.map((month) => month.count).join(", ")}`,
    );
}

function renderClientUsers() {
    const query = clientUserSearch.value.trim().toLocaleLowerCase();
    const visibleUsers = clientUsers.filter((user) =>
        `${user.fullName} ${user.email} ${user.clientName}`.toLocaleLowerCase().includes(query),
    );
    const rows = visibleUsers.map((user) => {
        const row = document.createElement("tr");
        row.dataset.userId = String(user.id);
        const identityCell = document.createElement("td");
        const identity = document.createElement("span");
        identity.className = "client-cell";
        const initials = document.createElement("i");
        initials.textContent = user.fullName.trim().split(/\s+/).slice(0, 2)
            .map((part) => part[0] || "").join("").toLocaleUpperCase();
        const details = document.createElement("span");
        const name = document.createElement("strong");
        name.textContent = user.fullName;
        const email = document.createElement("small");
        email.textContent = user.email;
        details.append(name, email);
        identity.append(initials, details);
        identityCell.append(identity);

        const permissionCell = document.createElement("td");
        const permissionSummary = document.createElement("span");
        permissionSummary.className = "client-user-permission-preview";
        permissionSummary.textContent = (user.permissions || []).map(permissionLabel).join(", ") || "—";
        permissionCell.append(permissionSummary);

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = `status-pill ${user.status === "active" ? "status-paid" : "status-draft"}`;
        status.textContent = user.status === "active" ? "Activo" : "Inactivo";
        statusCell.append(status);

        const actionsCell = document.createElement("td");
        const detailsButton = document.createElement("button");
        detailsButton.type = "button";
        detailsButton.className = "user-edit-button";
        detailsButton.dataset.viewUser = String(user.id);
        detailsButton.textContent = "Detalhes";
        actionsCell.append(detailsButton);
        if (canManageClientUsers()) {
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "user-edit-button";
            editButton.dataset.editUser = String(user.id);
            editButton.textContent = "Editar";
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "user-edit-button is-danger";
            deleteButton.dataset.deleteUser = String(user.id);
            deleteButton.textContent = "Eliminar";
            actionsCell.append(editButton, deleteButton);
        }

        row.append(
            identityCell,
            makeCell(user.clientName),
            permissionCell,
            statusCell,
            makeCell(formatDate(user.createdAt)),
            actionsCell,
        );
        return row;
    });

    clientUserRows.replaceChildren(...rows);
    clientUsersCount.textContent = String(clientUsers.length);
    document.getElementById("clientUserTotal").textContent = String(clientUsers.length);
    document.getElementById("clientUserActive").textContent =
        String(clientUsers.filter((user) => user.status === "active").length);
    document.getElementById("clientUserClients").textContent =
        String(new Set(clientUsers.map((user) => user.clientId)).size);
    renderRegistrationChart();
    if (!clientUsers.length) {
        setFeedback(clientUsersFeedback, "Ainda não existem utilizadores de clientes.");
    } else {
        setFeedback(clientUsersFeedback, `${visibleUsers.length} utilizador(es) apresentados.`);
    }
}

function renderPermissionOptions(selectedPermissions = []) {
    const selected = new Set(selectedPermissions);
    const checkboxes = permissionOptions.map((permission) => {
        const label = document.createElement("label");
        label.className = "client-user-permission-option";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "permissions";
        checkbox.value = permission.code;
        checkbox.checked = selected.has(permission.code);
        const description = document.createElement("span");
        description.textContent = permission.description;
        label.append(checkbox, description);
        return label;
    });
    clientUserPermissions.replaceChildren(...checkboxes);
}

function openCreateDialog() {
    if (!canManageClientUsers() && !isDemoReadOnly()) return;
    editingUserId = null;
    clientUserForm.reset();
    setFeedback(clientUserFormFeedback, "");
    document.getElementById("clientUserDialogTitle").textContent = "Criar utilizador do cliente";
    document.getElementById("saveClientUser").textContent = "Criar conta";
    document.getElementById("clientUserPasswordHint").textContent = "(mínimo 8 caracteres)";
    const hasClients = clients.length > 0;
    clientUserClient.disabled = !hasClients;
    document.getElementById("saveClientUser").disabled = isDemoReadOnly() || !hasClients;
    clientUserPassword.required = true;
    clientUserPassword.placeholder = "";
    clientUserStatus.value = "active";
    renderPermissionOptions(["dashboard.view", "invoices.view"]);
    if (isDemoReadOnly()) {
        setFeedback(clientUserFormFeedback, "Modo de demonstração: não é possível guardar alterações.");
    } else if (!hasClients) {
        setFeedback(clientUserFormFeedback, "Adicione primeiro um cliente para criar uma conta de acesso.", true);
    }
    clientUserDialog.showModal();
    clientUserName.focus();
}

function openEditDialog(user) {
    if (!canManageClientUsers()) return;
    editingUserId = user.id;
    clientUserForm.reset();
    setFeedback(clientUserFormFeedback, "");
    document.getElementById("clientUserDialogTitle").textContent = "Editar utilizador do cliente";
    document.getElementById("saveClientUser").textContent = "Guardar alterações";
    document.getElementById("saveClientUser").disabled = false;
    clientUserClient.disabled = false;
    document.getElementById("clientUserPasswordHint").textContent = "(deixe em branco para manter)";
    clientUserPassword.required = false;
    clientUserPassword.placeholder = "Opcional";
    clientUserClient.value = String(user.clientId);
    clientUserName.value = user.fullName;
    clientUserTaxNumber.value = user.personalTaxNumber || "";
    clientUserEmail.value = user.email;
    clientUserStatus.value = user.status;
    renderPermissionOptions(user.permissions || []);
    clientUserDialog.showModal();
    clientUserName.focus();
}

function renderTableRows(target, rows, emptyMessage, columns) {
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

function openDetails(detail) {
    selectedUserDetail = detail;
    const { user, client } = detail;
    document.getElementById("clientUserDetailsTitle").textContent = user.fullName;
    document.getElementById("clientUserDetailsSummary").textContent =
        `${user.email} · ${user.clientName}`;
    const items = [
        ["Nome", user.fullName],
        ["E-mail", user.email],
        ["NIF do utilizador", user.personalTaxNumber],
        ["Cliente associado", client.name],
        ["E-mail do cliente", client.email],
        ["Telefone", client.phone],
        ["NIF do cliente", client.taxNumber],
        ["Cidade", client.city],
        ["Endereço", client.address],
        ["Estado da conta", user.status === "active" ? "Activo" : "Inactivo"],
        ["Registado em", formatDate(user.createdAt)],
    ];
    const detailNodes = [];
    items.forEach(([label, value]) => {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = value || "—";
        detailNodes.push(term, description);
    });
    document.getElementById("clientUserDetails").replaceChildren(...detailNodes);

    const permissionChips = (user.permissions || []).map((permission) => {
        const chip = document.createElement("span");
        chip.className = "client-user-permission-chip";
        chip.textContent = permissionLabel(permission);
        return chip;
    });
    document.getElementById("clientUserPermissionSummary").replaceChildren(...permissionChips);

    const subscriptions = detail.subscriptions.map((subscription) => {
        const row = document.createElement("tr");
        row.append(
            makeCell(subscription.name),
            makeCell(subscription.status),
            makeCell(subscription.billingInterval),
            makeCell(formatDate(subscription.nextBillingAt)),
            makeCell(currencyFormatter(subscription.currency).format(subscription.amount)),
        );
        return row;
    });
    renderTableRows(
        document.getElementById("clientUserSubscriptions"),
        subscriptions,
        "Sem subscrições registadas.",
        5,
    );

    const payments = detail.payments.map((payment) => {
        const row = document.createElement("tr");
        row.append(
            makeCell(formatDate(payment.paidAt || payment.createdAt)),
            makeCell(payment.reference || payment.invoiceNumber || payment.subscriptionName),
            makeCell(payment.status),
            makeCell(payment.method),
            makeCell(currencyFormatter(payment.currency).format(payment.amount)),
        );
        return row;
    });
    renderTableRows(
        document.getElementById("clientUserPayments"),
        payments,
        "Sem pagamentos registados.",
        5,
    );
    document.getElementById("editClientUserFromDetails").hidden = !canManageClientUsers();
    clientUserDetailsFeedback.textContent = "";
    clientUserDetailsDialog.showModal();
}

async function loadClientUsers() {
    setFeedback(clientUsersFeedback, "A carregar utilizadores…");
    const [usersPayload, clientsPayload, permissionsPayload] = await Promise.all([
        window.finoraApi.request("/client-users"),
        (canManageClientUsers() || isDemoReadOnly())
            ? window.finoraApi.request("/client-users/clients")
            : Promise.resolve({ data: [] }),
        window.finoraApi.request("/client-users/permission-options"),
    ]);
    clientUsers = usersPayload.data;
    clients = clientsPayload.data;
    permissionOptions = permissionsPayload.data;
    const options = clients.map((client) => {
        const option = document.createElement("option");
        option.value = String(client.id);
        option.textContent = client.name;
        return option;
    });
    clientUserClient.replaceChildren(...options);
    clientUserClient.disabled = options.length === 0;
    document.getElementById("createClientUserButton").disabled = false;
    document.getElementById("saveClientUser").disabled = options.length === 0;
    renderPermissionOptions();
    if (!options.length) {
        setFeedback(clientUsersFeedback, "Adicione primeiro um cliente para criar uma conta de acesso.");
    }
    renderClientUsers();
}

document.getElementById("createClientUserButton").addEventListener("click", openCreateDialog);
document.getElementById("closeClientUserDialog").addEventListener("click", () => clientUserDialog.close());
document.getElementById("cancelClientUserDialog").addEventListener("click", () => clientUserDialog.close());
clientUserDialog.addEventListener("click", (event) => {
    if (event.target === clientUserDialog) clientUserDialog.close();
});
document.getElementById("closeClientUserDetails").addEventListener("click", () => clientUserDetailsDialog.close());
document.getElementById("closeClientUserDetailsFooter").addEventListener("click", () => clientUserDetailsDialog.close());
clientUserDetailsDialog.addEventListener("click", (event) => {
    if (event.target === clientUserDetailsDialog) clientUserDetailsDialog.close();
});
document.getElementById("editClientUserFromDetails").addEventListener("click", () => {
    if (!selectedUserDetail) return;
    clientUserDetailsDialog.close();
    openEditDialog(selectedUserDetail.user);
});

clientUserForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isDemoReadOnly()) {
        setFeedback(clientUserFormFeedback, "Modo de demonstração: não é possível guardar alterações.", true);
        return;
    }
    if (!clients.length) {
        setFeedback(clientUserFormFeedback, "Adicione primeiro um cliente para criar uma conta de acesso.", true);
        return;
    }
    const permissions = [...clientUserForm.querySelectorAll('input[name="permissions"]:checked')]
        .map((checkbox) => checkbox.value);
    const request = {
        clientId: Number(clientUserClient.value),
        fullName: clientUserName.value.trim(),
        personalTaxNumber: clientUserTaxNumber.value.trim() || null,
        email: clientUserEmail.value.trim(),
        password: clientUserPassword.value || null,
        status: clientUserStatus.value,
        permissions,
    };
    try {
        if (editingUserId === null) {
            const response = await window.finoraApi.request("/client-users", {
                method: "POST",
                body: JSON.stringify({ ...request, password: clientUserPassword.value }),
            });
            clientUsers.unshift(response.data);
        } else {
            const response = await window.finoraApi.request(`/client-users/${editingUserId}`, {
                method: "PUT",
                body: JSON.stringify(request),
            });
            clientUsers = clientUsers.map((user) =>
                user.id === editingUserId ? response.data : user,
            );
        }
        clientUserDialog.close();
        renderClientUsers();
    } catch (error) {
        setFeedback(clientUserFormFeedback, error.message, true);
    }
});

clientUserRows.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const userId = Number(button.dataset.viewUser || button.dataset.editUser || button.dataset.deleteUser);
    const user = clientUsers.find((record) => record.id === userId);
    if (!user) return;
    if (button.dataset.viewUser) {
        try {
            const response = await window.finoraApi.request(`/client-users/${user.id}`);
            openDetails(response.data);
        } catch (error) {
            setFeedback(clientUsersFeedback, error.message, true);
        }
        return;
    }
    if (button.dataset.editUser) {
        openEditDialog(user);
        return;
    }
    if (!button.dataset.deleteUser || !canManageClientUsers()) return;
    const confirmation = window.finoraTranslate?.(`Eliminar o acesso de ${user.fullName}?`)
        || `Eliminar o acesso de ${user.fullName}?`;
    if (!window.confirm(confirmation)) return;
    try {
        await window.finoraApi.request(`/client-users/${user.id}`, { method: "DELETE" });
        clientUsers = clientUsers.filter((record) => record.id !== user.id);
        renderClientUsers();
    } catch (error) {
        setFeedback(clientUsersFeedback, error.message, true);
    }
});

clientUserSearch.addEventListener("input", renderClientUsers);
window.finoraAuth.ready
    .then(loadClientUsers)
    .catch((error) => setFeedback(clientUsersFeedback, error.message, true));
