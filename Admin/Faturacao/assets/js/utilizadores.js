const userRows = document.getElementById("userRows");
const userSearch = document.getElementById("userSearch");
const globalSearch = document.getElementById("globalSearch");
const usersCount = document.getElementById("usersCount");
const userDialog = document.getElementById("userDialog");
const userForm = document.getElementById("userForm");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userPassword = document.getElementById("userPassword");
const userRole = document.getElementById("userRole");
const userDetailsMeta = document.getElementById("userDetailsMeta");
const userDetailStatus = document.getElementById("userDetailStatus");
const userDetailCreated = document.getElementById("userDetailCreated");
const userDetailActivity = document.getElementById("userDetailActivity");
const deleteUserFromDialog = document.getElementById("deleteUserFromDialog");
const pageToast = document.getElementById("pageToast");
const roleGrid = document.getElementById("roleGrid");
const dialogUserList = document.getElementById("dialogUserList");
const dialogProfileList = document.getElementById("dialogProfileList");
const profileDialog = document.getElementById("profileDialog");
const profileForm = document.getElementById("profileForm");
const profileName = document.getElementById("profileName");
const profileDescription = document.getElementById("profileDescription");
const profilePermissionGrid = document.getElementById("profilePermissionGrid");
const selectAllPermissions = document.getElementById("selectAllPermissions");
const deleteRecordDialog = document.getElementById("deleteRecordDialog");
const profileReassignmentField = document.getElementById("profileReassignmentField");
const profileReassignment = document.getElementById("profileReassignment");
const permissionLabels = {
    "dashboard.view": "Consultar o painel",
    "invoices.view": "Consultar facturas",
    "invoices.manage": "Gerir facturas",
    "clients.view": "Consultar clientes",
    "clients.manage": "Gerir clientes",
    "companies.view": "Consultar empresas",
    "companies.manage": "Gerir empresas",
    "products.view": "Consultar produtos",
    "products.manage": "Gerir produtos",
    "payments.view": "Consultar pagamentos",
    "payments.manage": "Gerir pagamentos",
    "subscriptions.view": "Consultar subscrições",
    "subscriptions.manage": "Gerir subscrições",
    "logistics.view": "Consultar logística",
    "logistics.manage": "Gerir logística",
    "agt.view": "Consultar AGT",
    "agt.manage": "Gerir AGT",
    "reports.view": "Consultar relatórios",
    "history.view": "Consultar histórico de actividade",
    "workflows.view": "Consultar workflows",
    "workflows.manage": "Gerir workflows",
    "users.view": "Consultar utilizadores da empresa",
    "users.manage": "Gerir utilizadores da empresa",
    "profiles.manage": "Gerir perfis e permissões",
    "settings.view": "Consultar opções da aplicação",
    "client_users.view": "Consultar utilizadores dos clientes",
    "client_users.manage": "Gerir utilizadores dos clientes",
};
const permissionGroups = [
    { title: "Painel e opções", codes: ["dashboard.view", "settings.view"] },
    { title: "Facturação e pagamentos", codes: ["invoices.view", "invoices.manage", "payments.view", "payments.manage"] },
    { title: "Clientes e produtos", codes: ["clients.view", "clients.manage", "products.view", "products.manage"] },
    { title: "Empresa e utilizadores", codes: ["companies.view", "companies.manage", "users.view", "users.manage", "profiles.manage"] },
    { title: "Operações", codes: ["subscriptions.view", "subscriptions.manage", "logistics.view", "logistics.manage", "agt.view", "agt.manage"] },
    { title: "Relatórios e workflows", codes: ["reports.view", "history.view", "workflows.view", "workflows.manage"] },
    { title: "Acessos do portal de clientes", codes: ["client_users.view", "client_users.manage"] },
];
let users = [];
let profiles = [];
let permissionCatalog = [];
let activeStatus = "all";
let editingUserId = null;
let editingProfileId = null;
let deletingRecord = null;
let toastTimer;

function showToast(message) {
    pageToast.textContent = window.finoraTranslate?.(message) || message;
    pageToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => pageToast.classList.remove("is-visible"), 2800);
}

function getInitials(name) {
    return name.trim().split(/\s+/).slice(0, 2)
        .map((part) => part.charAt(0).toLocaleUpperCase()).join("");
}

function filterUsers() {
    const query = userSearch.value.trim().toLocaleLowerCase();
    let visibleCount = 0;
    userRows.querySelectorAll("tr").forEach((row) => {
        const statusMatches = activeStatus === "all" || row.dataset.status === activeStatus;
        const queryMatches = row.textContent.toLocaleLowerCase().includes(query);
        row.hidden = !(statusMatches && queryMatches);
        if (!row.hidden) visibleCount += 1;
    });
    usersCount.textContent = window.finoraTranslate?.("A mostrar {visible} de {total} utilizadores")
        ?.replace("{visible}", String(visibleCount))
        .replace("{total}", String(users.length))
        || `A mostrar ${visibleCount} de ${users.length} utilizadores`;
}

function updateCounts() {
    const activeCount = users.filter((user) => user.status === "active").length;
    document.getElementById("totalUsers").textContent = String(users.length);
    document.getElementById("activeUsers").textContent = String(activeCount);
    document.getElementById("pendingUsers").textContent = String(users.length - activeCount);
    document.getElementById("usersBadge").textContent = String(users.length);
}

function createUserRow(user) {
    const row = document.createElement("tr");
    row.dataset.userId = String(user.id);
    row.dataset.status = user.status;
    row.dataset.name = user.fullName;
    row.dataset.email = user.email;
    row.dataset.role = user.profileName;
    row.dataset.profileId = String(user.profileId);

    const identityCell = document.createElement("td");
    const identity = document.createElement("button");
    identity.className = "client-cell user-details-button";
    identity.type = "button";
    identity.dataset.requiresPermission = "users.view";
    identity.setAttribute("aria-label", `Abrir detalhes do utilizador ${user.fullName}`);
    const initials = document.createElement("i");
    initials.textContent = getInitials(user.fullName);
    const details = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = user.fullName;
    const email = document.createElement("small");
    email.textContent = user.email;
    details.append(name, email);
    identity.append(initials, details);
    identityCell.append(identity);

    const roleCell = document.createElement("td");
    roleCell.textContent = user.profileName;
    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = `status-pill ${user.status === "active" ? "status-paid" : "status-pending"}`;
    status.textContent = window.finoraTranslate?.(user.status === "active" ? "Activo" : "Inactivo")
        || (user.status === "active" ? "Activo" : "Inactivo");
    statusCell.append(status);
    const activityCell = document.createElement("td");
    activityCell.textContent = user.lastActivityAt
        ? new Intl.DateTimeFormat(document.documentElement.lang || "pt-AO", {
            dateStyle: "medium",
            timeStyle: "short",
        }).format(new Date(user.lastActivityAt))
        : "—";
    const actionCell = document.createElement("td");
    const editButton = document.createElement("button");
    editButton.className = "user-edit-button";
    editButton.type = "button";
    editButton.textContent = window.finoraTranslate?.("Editar") || "Editar";
    editButton.dataset.requiresPermission = "users.manage";
    actionCell.append(editButton);
    row.append(identityCell, roleCell, statusCell, activityCell, actionCell);
    return row;
}

function renderUsers() {
    userRows.replaceChildren(...users.map(createUserRow));
    updateCounts();
    filterUsers();
    renderDialogUserList();
}

function getProfileById(id) {
    return profiles.find((profile) => String(profile.id) === String(id));
}

function syncUserRoles(selectedProfileId) {
    const options = profiles.map((profile) => {
        const option = document.createElement("option");
        option.value = String(profile.id);
        option.textContent = profile.name;
        return option;
    });
    userRole.replaceChildren(...options);
    userRole.value = profiles.some((profile) => String(profile.id) === String(selectedProfileId))
        ? String(selectedProfileId)
        : (options[0]?.value || "");
}

function createManagementRecord(id, title, subtitle, actions) {
    const record = document.createElement("div");
    record.className = "management-record";
    record.dataset.recordId = String(id);
    const details = document.createElement("span");
    details.className = "management-record-details";
    const name = document.createElement("strong");
    name.textContent = title;
    const description = document.createElement("small");
    description.textContent = subtitle;
    details.append(name, description);
    const controls = document.createElement("span");
    controls.className = "management-record-actions";
    actions.forEach((action) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = action.className;
        button.dataset.action = action.name;
        button.dataset.requiresPermission = action.permission;
        button.textContent = action.label;
        button.setAttribute("aria-label", `${action.label}: ${title}`);
        button.disabled = Boolean(action.disabled);
        controls.append(button);
    });
    record.append(details, controls);
    return record;
}

function renderDialogUserList() {
    const records = users.map((user) => createManagementRecord(
        user.id,
        user.fullName,
        `${user.email} · ${user.profileName}`,
        [
            { name: "edit", label: "Editar", className: "management-edit-button", permission: "users.manage" },
            {
                name: "delete",
                label: "Eliminar",
                className: "management-delete-button",
                permission: "users.manage",
                disabled: user.id === window.finoraAuth?.user?.id,
            },
        ],
    ));
    dialogUserList.replaceChildren(...records);
    if (!records.length) {
        const emptyState = document.createElement("p");
        emptyState.className = "management-empty-state";
        emptyState.textContent = "Ainda não existem utilizadores.";
        dialogUserList.append(emptyState);
    }
}

function renderDialogProfileList() {
    const records = profiles.map((profile) => createManagementRecord(
        profile.id,
        profile.name,
        `${profile.permissions.length} permissões`,
        [
            { name: "edit", label: "Editar", className: "management-edit-button", permission: "profiles.manage" },
            { name: "delete", label: "Eliminar", className: "management-delete-button", permission: "profiles.manage" },
        ],
    ));
    dialogProfileList.replaceChildren(...records);
    if (!records.length) {
        const emptyState = document.createElement("p");
        emptyState.className = "management-empty-state";
        emptyState.textContent = "Ainda não existem perfis.";
        dialogProfileList.append(emptyState);
    }
}

function openUserDialog(user) {
    editingUserId = user?.id ?? null;
    userForm.reset();
    const currentUser = window.finoraAuth.user;
    const canManageUsers = currentUser.permissions.includes("users.manage");
    const readOnly = Boolean(user) && !canManageUsers;
    userPassword.type = "password";
    userPassword.required = !user;
    userName.readOnly = readOnly;
    userEmail.readOnly = readOnly;
    userPassword.disabled = readOnly;
    userPassword.closest(".invoice-field").hidden = readOnly;
    document.getElementById("toggleUserPassword").hidden = readOnly;
    userRole.disabled = readOnly;
    document.getElementById("manageUserRoles").hidden = readOnly;
    document.getElementById("saveUser").hidden = readOnly;
    deleteUserFromDialog.hidden = !user || readOnly || user.id === currentUser.id;
    userDetailsMeta.hidden = !user;
    document.getElementById("toggleUserPassword").textContent = "Mostrar";
    document.getElementById("toggleUserPassword").setAttribute("aria-label", "Mostrar palavra-passe");
    document.getElementById("toggleUserPassword").setAttribute("aria-pressed", "false");
    document.getElementById("userPasswordLabel").textContent = user
        ? "Alterar palavra-passe (opcional)" : "Palavra-passe";
    document.getElementById("userPasswordHelp").textContent = user
        ? "Deixe em branco para manter a palavra-passe actual; se alterar, use pelo menos 8 caracteres."
        : "Use pelo menos 8 caracteres. A palavra-passe é guardada de forma segura.";
    syncUserRoles(user?.profileId);
    document.getElementById("userDialogTitle").textContent = readOnly
        ? "Detalhes do utilizador" : user ? "Editar utilizador" : "Criar utilizador";
    document.getElementById("userDialogDescription").textContent = readOnly
        ? "Consulte os dados e a função atribuída a este utilizador."
        : user ? "Actualize os dados e a função deste utilizador."
            : "Preencha os dados para adicionar um utilizador à empresa.";
    document.getElementById("saveUser").textContent = user
        ? "Guardar alterações" : "Criar utilizador";
    if (user) {
        userName.value = user.fullName;
        userEmail.value = user.email;
        const formatDate = (value) => value
            ? new Intl.DateTimeFormat(document.documentElement.lang || "pt-AO", {
                dateStyle: "medium",
                timeStyle: "short",
            }).format(new Date(value))
            : "—";
        userDetailStatus.textContent = window.finoraTranslate?.(
            user.status === "active" ? "Activo" : "Inactivo",
        ) || (user.status === "active" ? "Activo" : "Inactivo");
        userDetailCreated.textContent = formatDate(user.createdAt);
        userDetailActivity.textContent = formatDate(user.lastActivityAt);
    }
    renderDialogUserList();
    userDialog.showModal();
    window.finoraAuth.applyPermissions(userDialog);
    if (user) userName.focus();
}

function createPermissionInput(permission) {
    const label = document.createElement("label");
    label.className = "permission-option";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = permission.code;
    input.name = "permissions";
    const translatedLabel = permissionLabels[permission.code] || permission.description;
    const text = document.createElement("span");
    text.textContent = window.finoraTranslate?.(translatedLabel) || translatedLabel;
    label.append(input, text);
    return label;
}

function renderPermissionGrid(selectedPermissions = []) {
    const availablePermissions = new Map(
        permissionCatalog
            .filter((permission) => permission.code !== "portal.view")
            .map((permission) => [permission.code, permission]),
    );
    const groups = [".view", ".manage"].map((suffix) => {
        const titleText = suffix === ".view" ? "Permissões de consulta" : "Permissões de gestão";
        const section = document.createElement("section");
        section.className = "permission-section";
        const title = document.createElement("h3");
        title.textContent = window.finoraTranslate?.(titleText) || titleText;
        section.append(title);
        const groupedCodes = new Set();
        const categories = permissionGroups.map((group) => {
            const options = group.codes
                .filter((code) => code.endsWith(suffix))
                .map((code) => {
                    const permission = availablePermissions.get(code);
                    if (!permission) return null;
                    groupedCodes.add(code);
                    return createPermissionInput(permission);
                })
                .filter(Boolean);
            if (!options.length) return null;
            const category = document.createElement("section");
            category.className = "permission-category";
            const categoryTitle = document.createElement("h4");
            categoryTitle.textContent = window.finoraTranslate?.(group.title) || group.title;
            const optionList = document.createElement("div");
            optionList.className = "permission-category-options";
            optionList.append(...options);
            category.append(categoryTitle, optionList);
            return category;
        }).filter(Boolean);
        const ungrouped = [...availablePermissions.values()]
            .filter((permission) => permission.code.endsWith(suffix) && !groupedCodes.has(permission.code))
            .map(createPermissionInput);
        if (ungrouped.length) {
            const category = document.createElement("section");
            category.className = "permission-category";
            const categoryTitle = document.createElement("h4");
            const otherPermissions = window.finoraTranslate?.("Outras permissões") || "Outras permissões";
            categoryTitle.textContent = otherPermissions;
            const optionList = document.createElement("div");
            optionList.className = "permission-category-options";
            optionList.append(...ungrouped);
            category.append(categoryTitle, optionList);
            categories.push(category);
        }
        section.append(...categories);
        return section;
    });
    const otherPermissions = [...availablePermissions.values()]
        .filter((permission) => !permission.code.endsWith(".view") && !permission.code.endsWith(".manage"))
        .map(createPermissionInput);
    if (otherPermissions.length) {
        const section = document.createElement("section");
        section.className = "permission-section";
        const title = document.createElement("h3");
        title.textContent = window.finoraTranslate?.("Outras permissões") || "Outras permissões";
        const options = document.createElement("div");
        options.className = "permission-category-options";
        options.append(...otherPermissions);
        section.append(title, options);
        groups.push(section);
    }
    profilePermissionGrid.replaceChildren(...groups);
    const selected = new Set(selectedPermissions);
    const permissionInputs = [...profilePermissionGrid.querySelectorAll('input[name="permissions"]')];
    permissionInputs.forEach((input) => {
        input.checked = selected.has(input.value);
        input.addEventListener("change", updateSelectAllPermissions);
    });
    updateSelectAllPermissions();
}

function updateSelectAllPermissions() {
    const inputs = [...profilePermissionGrid.querySelectorAll('input[name="permissions"]')];
    const selectedCount = inputs.filter((input) => input.checked).length;
    selectAllPermissions.checked = inputs.length > 0 && selectedCount === inputs.length;
    selectAllPermissions.indeterminate = selectedCount > 0 && selectedCount < inputs.length;
    selectAllPermissions.setAttribute(
        "aria-checked",
        selectAllPermissions.indeterminate ? "mixed" : String(selectAllPermissions.checked),
    );
}

selectAllPermissions.addEventListener("change", () => {
    profilePermissionGrid.querySelectorAll('input[name="permissions"]').forEach((input) => {
        input.checked = selectAllPermissions.checked;
    });
    updateSelectAllPermissions();
});

function openProfileDialog(profile) {
    editingProfileId = profile?.id ?? null;
    profileForm.reset();
    document.getElementById("profileDialogTitle").textContent = profile
        ? "Editar perfil" : "Criar perfil";
    document.getElementById("profileDialogDescription").textContent = profile
        ? "Actualize o nome, a descrição e as permissões deste perfil."
        : "Defina o nome, a descrição e as permissões deste perfil.";
    document.getElementById("saveProfile").textContent = profile
        ? "Guardar alterações" : "Criar perfil";
    if (profile) {
        profileName.value = profile.name;
        profileDescription.value = profile.description;
    }
    renderPermissionGrid(profile?.permissions || []);
    renderDialogProfileList();
    profileDialog.showModal();
    if (profile) profileName.focus();
}

function renderProfiles() {
    const cards = profiles.map((profile) => {
        const card = document.createElement("article");
        card.className = "role-card";
        card.tabIndex = 0;
        card.dataset.profileId = String(profile.id);
        card.setAttribute("aria-label", `Editar perfil ${profile.name}`);
        const icon = document.createElement("span");
        icon.className = "role-icon role-icon-viewer";
        icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 1.5" /></svg>';
        const copy = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = profile.name;
        const description = document.createElement("p");
        description.textContent = profile.description;
        copy.append(title, description);
        const permissionCount = document.createElement("small");
        permissionCount.textContent = `${profile.permissions.length} permissões`;
        const actions = document.createElement("div");
        actions.className = "profile-actions";
        const edit = document.createElement("button");
        edit.className = "profile-edit-button";
        edit.dataset.requiresPermission = "profiles.manage";
        edit.type = "button";
        edit.textContent = "Editar";
        const remove = document.createElement("button");
        remove.className = "profile-delete-button";
        remove.dataset.requiresPermission = "profiles.manage";
        remove.type = "button";
        remove.textContent = "Eliminar";
        actions.append(edit, remove);
        card.append(icon, copy, permissionCount, actions);
        return card;
    });
    roleGrid.replaceChildren(...cards);
    syncUserRoles(userRole.value);
    renderDialogProfileList();
}

async function loadTeamData() {
    try {
        const [usersPayload, profilesPayload, permissionsPayload] = await Promise.all([
            window.finoraApi.request("/users"),
            window.finoraApi.request("/profiles"),
            window.finoraApi.request("/permissions"),
        ]);
        users = usersPayload.data;
        profiles = profilesPayload.data;
        permissionCatalog = permissionsPayload.data;
        renderProfiles();
        renderUsers();
        return true;
    } catch (error) {
        showToast(error.message);
        return false;
    }
}

userEmail.addEventListener("input", () => userEmail.setCustomValidity(""));
profileName.addEventListener("input", () => profileName.setCustomValidity(""));
document.getElementById("createUserButton").addEventListener("click", () => openUserDialog(null));
document.getElementById("manageUserRoles").addEventListener("click", () => openProfileDialog(null));
document.getElementById("toggleUserPassword").addEventListener("click", function (event) {
    const button = event.currentTarget;
    const isVisible = userPassword.type === "text";
    userPassword.type = isVisible ? "password" : "text";
    button.textContent = isVisible ? "Mostrar" : "Ocultar";
    button.setAttribute("aria-label", isVisible ? "Mostrar palavra-passe" : "Ocultar palavra-passe");
    button.setAttribute("aria-pressed", String(!isVisible));
});
document.getElementById("newUserInDialog").addEventListener("click", () => openUserDialog(null));
deleteUserFromDialog.addEventListener("click", () => {
    const user = users.find((record) => record.id === editingUserId);
    if (!user || user.id === window.finoraAuth.user.id) return;
    userDialog.close();
    requestDelete("user", user);
});
document.getElementById("closeUserDialog").addEventListener("click", () => userDialog.close());
document.getElementById("cancelUserDialog").addEventListener("click", () => userDialog.close());
userDialog.addEventListener("click", (event) => {
    if (event.target === userDialog) userDialog.close();
});
userDialog.addEventListener("close", () => {
    userPassword.value = "";
    userPassword.type = "password";
});

userForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!window.finoraAuth.user.permissions.includes("users.manage")) return;
    const request = {
        fullName: userName.value.trim(),
        email: userEmail.value.trim(),
        password: userPassword.value || null,
        profileId: Number(userRole.value),
    };
    const duplicateEmail = users.some((user) =>
        user.id !== editingUserId && user.email.toLocaleLowerCase() === request.email.toLocaleLowerCase(),
    );
    if (duplicateEmail) {
        userEmail.setCustomValidity(window.finoraTranslate("Este e-mail já tem acesso ou um convite pendente."));
        userEmail.reportValidity();
        return;
    }
    try {
        const response = await window.finoraApi.request(
            editingUserId ? `/users/${editingUserId}` : "/users",
            { method: editingUserId ? "PUT" : "POST", body: JSON.stringify(request) },
        );
        const savedUser = response.data;
        users = editingUserId
            ? users.map((user) => user.id === savedUser.id ? savedUser : user)
            : [savedUser, ...users];
        userDialog.close();
        renderUsers();
        showToast(editingUserId ? "Dados actualizados." : "Utilizador criado.");
    } catch (error) {
        if (error.code === "duplicate_user") {
            userEmail.setCustomValidity(window.finoraTranslate("Este e-mail já está registado numa conta."));
            userEmail.reportValidity();
        } else {
            showToast(error.message);
        }
    }
});

document.getElementById("createProfileButton").addEventListener("click", () => openProfileDialog(null));
document.getElementById("newProfileInDialog").addEventListener("click", () => openProfileDialog(null));
document.getElementById("closeProfileDialog").addEventListener("click", () => profileDialog.close());
document.getElementById("cancelProfileDialog").addEventListener("click", () => profileDialog.close());
profileDialog.addEventListener("click", (event) => {
    if (event.target === profileDialog) profileDialog.close();
});

profileForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const permissionCodes = [...profilePermissionGrid.querySelectorAll("input:checked")]
        .map((input) => input.value);
    const request = {
        name: profileName.value.trim(),
        description: profileDescription.value.trim(),
        permissions: permissionCodes,
    };
    const duplicateName = profiles.some((profile) =>
        profile.id !== editingProfileId && profile.name.toLocaleLowerCase() === request.name.toLocaleLowerCase(),
    );
    if (duplicateName) {
        profileName.setCustomValidity(window.finoraTranslate("Já existe um perfil com este nome."));
        profileName.reportValidity();
        return;
    }
    try {
        const response = await window.finoraApi.request(
            editingProfileId ? `/profiles/${editingProfileId}` : "/profiles",
            { method: editingProfileId ? "PUT" : "POST", body: JSON.stringify(request) },
        );
        const savedProfile = response.data;
        profiles = editingProfileId
            ? profiles.map((profile) => profile.id === savedProfile.id ? savedProfile : profile)
            : [...profiles, savedProfile];
        profileDialog.close();
        renderProfiles();
        renderUsers();
        showToast(editingProfileId ? "Perfil actualizado." : "Perfil creado.");
    } catch (error) {
        showToast(error.message);
    }
});

function requestDelete(type, record) {
    deletingRecord = { type, record };
    const isProfile = type === "profile";
    const assignedUsers = isProfile
        ? users.filter((user) => user.profileId === record.id)
        : [];
    const choices = profiles.filter((profile) => profile.id !== record.id);
    profileReassignment.replaceChildren(...choices.map((profile) => {
        const option = document.createElement("option");
        option.value = String(profile.id);
        option.textContent = profile.name;
        return option;
    }));
    profileReassignmentField.hidden = !isProfile || assignedUsers.length === 0;
    profileReassignment.required = isProfile && assignedUsers.length > 0;
    document.getElementById("deleteRecordTitle").textContent = isProfile
        ? "Eliminar perfil?" : "Eliminar utilizador?";
    document.getElementById("deleteRecordDescription").textContent = isProfile
        ? `${assignedUsers.length} utilizador(es) usam "${record.name}".`
        : `O utilizador "${record.fullName}" será removido da empresa.`;
    document.getElementById("confirmDeleteRecord").textContent = isProfile
        ? "Eliminar perfil" : "Eliminar utilizador";
    deleteRecordDialog.showModal();
}

roleGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".role-card");
    if (!card) return;
    const profile = getProfileById(card.dataset.profileId);
    if (!profile) return;
    if (event.target.closest(".profile-delete-button")) requestDelete("profile", profile);
    else openProfileDialog(profile);
});
roleGrid.addEventListener("keydown", (event) => {
    const card = event.target.closest(".role-card");
    if (card && card === event.target && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openProfileDialog(getProfileById(card.dataset.profileId));
    }
});

dialogUserList.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (!action) return;
    const user = users.find((record) =>
        String(record.id) === action.closest(".management-record").dataset.recordId,
    );
    if (!user) return;
    if (action.dataset.action === "edit") openUserDialog(user);
    else if (user.id !== window.finoraAuth?.user?.id) requestDelete("user", user);
});

dialogProfileList.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (!action) return;
    const profile = getProfileById(action.closest(".management-record").dataset.recordId);
    if (!profile) return;
    if (action.dataset.action === "edit") openProfileDialog(profile);
    else requestDelete("profile", profile);
});

document.getElementById("confirmDeleteRecord").addEventListener("click", async function () {
    if (!deletingRecord) return;
    const { type, record } = deletingRecord;
    const query = type === "profile" && profileReassignment.value
        ? `?replacementProfileId=${encodeURIComponent(profileReassignment.value)}`
        : "";
    try {
        await window.finoraApi.request(
            `/${type === "profile" ? "profiles" : "users"}/${record.id}${query}`,
            { method: "DELETE" },
        );
        deletingRecord = null;
        deleteRecordDialog.close();
        await loadTeamData();
        showToast("Registo eliminado.");
    } catch (error) {
        showToast(error.message);
    }
});

deleteRecordDialog.addEventListener("click", (event) => {
    if (event.target === deleteRecordDialog) deleteRecordDialog.close();
});
document.querySelectorAll("[data-user-status]").forEach((tab) => {
    tab.addEventListener("click", function () {
        activeStatus = tab.dataset.userStatus;
        document.querySelectorAll("[data-user-status]").forEach((otherTab) => {
            const selected = otherTab === tab;
            otherTab.classList.toggle("is-active", selected);
            otherTab.setAttribute("aria-selected", String(selected));
        });
        filterUsers();
    });
});
userRows.addEventListener("click", (event) => {
    const row = event.target.closest("tr[data-user-id]");
    if (!row) return;
    const user = users.find((record) => String(record.id) === row.dataset.userId);
    if (!user) return;
    if (event.target.closest(".user-edit-button, .user-details-button")) openUserDialog(user);
});
userSearch.addEventListener("input", filterUsers);
globalSearch.addEventListener("input", () => {
    userSearch.value = globalSearch.value;
    filterUsers();
});

window.finoraAuth.ready.then(async (user) => {
    if (!user) return;
    const loaded = await loadTeamData();
    const requestedUserId = new URLSearchParams(window.location.search).get("userId");
    if (!loaded || !requestedUserId) return;
    if (requestedUserId !== String(user.id)) {
        showToast("Este atalho só pode abrir a conta actualmente autenticada.");
        return;
    }
    const currentUser = users.find((record) => String(record.id) === requestedUserId);
    if (!currentUser) {
        showToast("Não foi possível encontrar o utilizador actualmente autenticado.");
        return;
    }
    openUserDialog(currentUser);
});
