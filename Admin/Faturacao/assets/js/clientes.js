(() => {
    const clientDialog = document.getElementById("clientDialog");
    const clientForm = document.getElementById("clientForm");
    const clientName = document.getElementById("clientName");
    const clientNif = document.getElementById("clientNif");
    const clientType = document.getElementById("clientType");
    const clientStatus = document.getElementById("clientStatus");
    const clientEmail = document.getElementById("clientEmail");
    const clientPhone = document.getElementById("clientPhone");
    const clientCity = document.getElementById("clientCity");
    const clientAddress = document.getElementById("clientAddress");
    const clientRows = document.getElementById("clientRows");
    const clientSearch = document.getElementById("clientSearch");
    const globalSearch = document.getElementById("globalSearch");
    const clientToast = document.getElementById("clientToast");
    const saveClientButton = clientForm.querySelector('button[type="submit"]');
    let clients = [];
    let activeFilter = "all";
    let currentPage = 1;
    let editingClientId = null;
    let toastTimer;
    const pageSize = 10;

    function showToast(message) {
        clientToast.textContent = window.finoraTranslate?.(message) || message;
        clientToast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => clientToast.classList.remove("is-visible"), 2800);
    }

    function normalizeIdentifier(value) {
        return value.trim().replace(/\s+/g, "").toLocaleUpperCase();
    }

    function clearNifError() {
        clientNif.setCustomValidity("");
    }

    function updateMetrics() {
        document.getElementById("totalClients").textContent = String(clients.length);
        document.getElementById("activeClients").textContent =
            String(clients.filter((client) => client.status === "Activo").length);
        document.getElementById("inactiveClients").textContent =
            String(clients.filter((client) => client.status === "Inactivo").length);
        document.getElementById("companyClients").textContent =
            String(clients.filter((client) => client.type === "Empresa").length);
        document.getElementById("clientCount").textContent = String(clients.length);
    }

    function createClientRow(client) {
        const row = document.createElement("tr");
        const clientCell = document.createElement("td");
        const identity = document.createElement("div");
        identity.className = "client-cell";
        const initials = document.createElement("i");
        initials.textContent = client.name.trim().split(/\s+/).slice(0, 2)
            .map((part) => part.charAt(0).toLocaleUpperCase()).join("");
        const details = document.createElement("span");
        const name = document.createElement("strong");
        name.textContent = client.name;
        const email = document.createElement("small");
        email.textContent = client.email || "Sem e-mail";
        details.append(name, email);
        identity.append(initials, details);
        clientCell.append(identity);

        const nifCell = document.createElement("td");
        nifCell.textContent = client.taxNumber || "—";

        const contactCell = document.createElement("td");
        contactCell.textContent = [client.email, client.phone].filter(Boolean).join(" · ") || "—";

        const typeCell = document.createElement("td");
        typeCell.textContent = client.type;

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = `status-pill ${client.status === "Activo" ? "status-paid" : "status-pending"}`;
        status.textContent = client.status;
        statusCell.append(status);

        const actionsCell = document.createElement("td");
        if (window.finoraAuth.user.permissions.includes("clients.manage")) {
            const buttons = document.createElement("div");
            buttons.className = "client-row-actions";
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "user-edit-button";
            editButton.dataset.editClient = String(client.id);
            editButton.textContent = "Editar";
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "user-edit-button is-danger";
            deleteButton.dataset.deleteClient = String(client.id);
            deleteButton.textContent = "Eliminar";
            buttons.append(editButton, deleteButton);
            actionsCell.append(buttons);
        } else {
            actionsCell.textContent = "—";
        }
        row.append(clientCell, nifCell, contactCell, typeCell, statusCell, actionsCell);
        row.dataset.searchText = [
            client.name, client.email, client.phone, client.taxNumber,
            client.type, client.status, client.city, client.address,
        ].filter(Boolean).join(" ").toLocaleLowerCase();
        row.dataset.status = client.status;
        return row;
    }

    function renderClients() {
        const query = clientSearch.value.trim().toLocaleLowerCase();
        const filteredClients = clients.filter((client) => {
            const matchesStatus = activeFilter === "all" || client.status === activeFilter;
            const searchableText = [
                client.name, client.email, client.phone, client.taxNumber,
                client.type, client.status, client.city, client.address,
            ].filter(Boolean).join(" ").toLocaleLowerCase();
            return matchesStatus && searchableText.includes(query);
        });
        const totalPages = Math.max(1, Math.ceil(filteredClients.length / pageSize));
        currentPage = Math.min(currentPage, totalPages);
        const start = (currentPage - 1) * pageSize;
        clientRows.replaceChildren(...filteredClients.slice(start, start + pageSize).map(createClientRow));
        document.getElementById("clientTableCount").textContent =
            `Mostrando ${Math.min(start + pageSize, filteredClients.length)} de ${filteredClients.length} clientes`;
        document.getElementById("clientPageInfo").textContent =
            `Página ${currentPage} de ${totalPages}`;
        document.getElementById("previousClients").disabled = currentPage <= 1;
        document.getElementById("nextClients").disabled = currentPage >= totalPages;
    }

    async function loadClients() {
        const response = await window.finoraApi.request("/clients");
        if (!Array.isArray(response.data)) {
            throw new Error("A resposta do servidor não contém uma lista de clientes válida.");
        }
        clients = response.data;
        updateMetrics();
        renderClients();
    }

    function openClientDialog() {
        if (!window.finoraAuth.user.permissions.includes("clients.manage")) return;
        editingClientId = null;
        clientForm.reset();
        clearNifError();
        document.getElementById("clientDialogTitle").textContent = "Novo cliente";
        document.querySelector("#clientDialog .dialog-heading p").textContent =
            "Preencha os dados de identificação e contacto.";
        saveClientButton.textContent = "Guardar cliente";
        clientDialog.showModal();
        clientName.focus();
    }

    document.getElementById("addClientButton").addEventListener("click", openClientDialog);
    clientRows.addEventListener("click", async (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        const client = clients.find((record) =>
            record.id === Number(button.dataset.editClient || button.dataset.deleteClient));
        if (!client) return;
        if (button.dataset.editClient) {
            editingClientId = client.id;
            clientForm.reset();
            clearNifError();
            clientName.value = client.name;
            clientNif.value = client.taxNumber || "";
            clientType.value = client.type || "Particular";
            clientStatus.value = client.status || "Activo";
            clientEmail.value = client.email || "";
            clientPhone.value = client.phone || "";
            clientCity.value = client.city || "";
            clientAddress.value = client.address || "";
            document.getElementById("clientDialogTitle").textContent = "Editar cliente";
            document.querySelector("#clientDialog .dialog-heading p").textContent =
                "Actualize os dados de identificação e contacto deste cliente.";
            saveClientButton.textContent = "Guardar alterações";
            clientDialog.showModal();
            clientName.focus();
            return;
        }

        if (!button.dataset.deleteClient
            || !window.confirm(`Eliminar o cliente ${client.name}? Esta acção só é permitida sem registos associados.`)) {
            return;
        }
        try {
            await window.finoraApi.request(`/clients/${client.id}`, { method: "DELETE" });
            clients = clients.filter((record) => record.id !== client.id);
            updateMetrics();
            renderClients();
            showToast("Cliente eliminado.");
        } catch (error) {
            showToast(error.message);
        }
    });
    document.getElementById("closeClientDialog").addEventListener("click", () => clientDialog.close());
    document.getElementById("cancelClient").addEventListener("click", () => clientDialog.close());
    clientDialog.addEventListener("click", (event) => {
        if (event.target === clientDialog) clientDialog.close();
    });
    clientNif.addEventListener("input", clearNifError);
    clientSearch.addEventListener("input", () => {
        currentPage = 1;
        renderClients();
    });
    globalSearch.addEventListener("input", () => {
        clientSearch.value = globalSearch.value;
        currentPage = 1;
        renderClients();
    });
    document.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter;
            currentPage = 1;
            document.querySelectorAll("[data-filter]").forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            renderClients();
        });
    });
    document.getElementById("previousClients").addEventListener("click", () => {
        currentPage -= 1;
        renderClients();
    });
    document.getElementById("nextClients").addEventListener("click", () => {
        currentPage += 1;
        renderClients();
    });

    document.getElementById("exportClients").addEventListener("click", () => {
        const header = ["Nome", "NIF", "Tipo", "Estado", "E-mail", "Telefone", "Cidade", "Endereço"];
        const rows = clients.map((client) => [
            client.name, client.taxNumber, client.type, client.status,
            client.email, client.phone, client.city, client.address,
        ]);
        const csvValue = (value) => `"${String(value || "").replaceAll('"', '""')}"`;
        const csv = [header, ...rows].map((row) => row.map(csvValue).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
        const download = document.createElement("a");
        download.href = url;
        download.download = "clientes.csv";
        download.click();
        setTimeout(() => URL.revokeObjectURL(url), 0);
    });

    clientForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!window.finoraAuth.user.permissions.includes("clients.manage")) return;
        clearNifError();
        saveClientButton.disabled = true;
        try {
            await loadClients();
            const taxNumber = normalizeIdentifier(clientNif.value);
            const existingClient = clients.find((client) =>
                client.id !== editingClientId
                && normalizeIdentifier(client.taxNumber || "") === taxNumber);
            if (existingClient) {
                clientNif.setCustomValidity(
                    `Já existe um cliente com este NIF: ${existingClient.name}.`,
                );
                clientNif.reportValidity();
                return;
            }

            const clientData = {
                name: clientName.value.trim(),
                taxNumber: clientNif.value.trim(),
                type: clientType.value,
                status: clientStatus.value,
                email: clientEmail.value.trim() || null,
                phone: clientPhone.value.trim() || null,
                city: clientCity.value.trim() || null,
                address: clientAddress.value.trim() || null,
            };
            const response = await window.finoraApi.request(
                editingClientId === null ? "/clients" : `/clients/${editingClientId}`,
                {
                    method: editingClientId === null ? "POST" : "PUT",
                    body: JSON.stringify(clientData),
                },
            );
            if (editingClientId === null) {
                clients = [response.data, ...clients];
                showToast("Cliente criado.");
            } else {
                clients = clients.map((client) => client.id === editingClientId
                    ? response.data
                    : client);
                showToast("Cliente actualizado.");
            }
            updateMetrics();
            renderClients();
            clientDialog.close();
            clientForm.reset();
            editingClientId = null;
        } catch (error) {
            if (error.code === "duplicate_client") {
                clientNif.setCustomValidity("Já existe um cliente com este NIF.");
                clientNif.reportValidity();
            } else {
                showToast(error.message);
            }
        } finally {
            saveClientButton.disabled = false;
        }
    });

    window.finoraAuth.ready
        .then(loadClients)
        .catch((error) => showToast(error.message));
})();
