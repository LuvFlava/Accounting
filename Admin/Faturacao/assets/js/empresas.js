(() => {
    const companyDialog = document.getElementById("companyDialog");
    const companyForm = document.getElementById("companyForm");
    const companyName = document.getElementById("companyName");
    const companyTaxNumber = document.getElementById("companyTaxNumber");
    const companyEmail = document.getElementById("companyEmail");
    const companyPhone = document.getElementById("companyPhone");
    const adminFullName = document.getElementById("adminFullName");
    const adminEmail = document.getElementById("adminEmail");
    const adminPassword = document.getElementById("adminPassword");
    const companyAdminFields = document.getElementById("companyAdminFields");
    const companyRows = document.getElementById("companyRows");
    const companyToast = document.getElementById("companyToast");
    const saveCompanyButton = document.getElementById("saveCompany");
    const companyFormFeedback = document.getElementById("companyFormFeedback");
    let companies = [];
    let editingCompanyId = null;
    let toastTimer;

    function showToast(message) {
        companyToast.textContent = window.finoraTranslate?.(message) || message;
        companyToast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => companyToast.classList.remove("is-visible"), 2800);
    }

    function normalizeIdentifier(value) {
        return value.trim().replace(/\s+/g, "").toLocaleUpperCase();
    }

    function clearValidationErrors() {
        [companyName, companyTaxNumber, adminEmail].forEach((input) => input.setCustomValidity(""));
    }

    function createCompanyRow(company, companyById) {
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        const name = document.createElement("span");
        name.className = "company-tree-name";
        name.style.paddingInlineStart = `${Math.max(0, company.hierarchyDepth || 0) * 18}px`;
        name.textContent = company.name;
        nameCell.append(name);

        const taxNumber = document.createElement("td");
        taxNumber.textContent = company.taxNumber || "—";
        const email = document.createElement("td");
        email.textContent = company.email || "—";
        const phone = document.createElement("td");
        phone.textContent = company.phone || "—";
        const parent = document.createElement("td");
        parent.textContent = company.parentCompanyId
            ? companyById.get(company.parentCompanyId)?.name || "Empresa-mãe"
            : "Empresa principal";
        const actions = document.createElement("td");
        if (window.finoraAuth.user.permissions.includes("companies.manage")) {
            const buttons = document.createElement("div");
            buttons.className = "company-row-actions";
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "user-edit-button";
            editButton.dataset.editCompany = String(company.id);
            editButton.textContent = "Editar";
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "user-edit-button is-danger";
            deleteButton.dataset.deleteCompany = String(company.id);
            deleteButton.textContent = "Eliminar";
            deleteButton.disabled = !company.parentCompanyId;
            deleteButton.title = company.parentCompanyId
                ? "Eliminar subsidiária vazia"
                : "A empresa activa não pode ser eliminada";
            buttons.append(editButton, deleteButton);
            actions.append(buttons);
        } else {
            actions.textContent = "—";
        }
        row.append(nameCell, taxNumber, email, phone, parent, actions);
        return row;
    }

    function renderCompanies() {
        const companyById = new Map(companies.map((company) => [company.id, company]));
        companyRows.replaceChildren(...companies.map((company) => createCompanyRow(company, companyById)));
        document.getElementById("companyTotal").textContent = String(companies.length);
        document.getElementById("subsidiaryTotal").textContent = String(Math.max(0, companies.length - 1));
        document.getElementById("companyCount").textContent = String(companies.length);

        const currentCompany = companies.find((company) =>
            company.id === window.finoraAuth.user.companyId)
            || companies.find((company) => !company.parentCompanyId);
        const parentText = currentCompany
            ? `Empresa actual: ${currentCompany.name}`
            : "A nova empresa será criada abaixo da empresa actual.";
        document.getElementById("companyParentLabel").textContent = parentText;
        document.getElementById("companyDialogParent").textContent = parentText;
    }

    async function loadCompanies() {
        const response = await window.finoraApi.request("/companies");
        if (!Array.isArray(response.data)) {
            throw new Error("A resposta do servidor não contém uma lista de empresas válida.");
        }
        companies = response.data;
        renderCompanies();
    }

    function openCompanyDialog() {
        if (!window.finoraAuth.user.permissions.includes("companies.manage")) return;
        editingCompanyId = null;
        companyForm.reset();
        clearValidationErrors();
        companyFormFeedback.textContent = "";
        companyAdminFields.hidden = false;
        adminFullName.required = true;
        adminEmail.required = true;
        adminPassword.required = true;
        document.getElementById("companyDialogTitle").textContent = "Nova empresa";
        document.querySelector("#companyDialog .dialog-heading p").textContent =
            "A nova empresa será criada abaixo da sua empresa actual e começará com um administrador.";
        saveCompanyButton.textContent = "Criar empresa";
        companyDialog.showModal();
        companyName.focus();
    }

    document.getElementById("createCompanyButton").addEventListener("click", openCompanyDialog);
    companyRows.addEventListener("click", async (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        const company = companies.find((record) =>
            record.id === Number(button.dataset.editCompany || button.dataset.deleteCompany));
        if (!company) return;
        if (button.dataset.editCompany) {
            editingCompanyId = company.id;
            companyForm.reset();
            clearValidationErrors();
            companyFormFeedback.textContent = "";
            companyName.value = company.name;
            companyTaxNumber.value = company.taxNumber || "";
            companyEmail.value = company.email || "";
            companyPhone.value = company.phone || "";
            companyAdminFields.hidden = true;
            adminFullName.required = false;
            adminEmail.required = false;
            adminPassword.required = false;
            document.getElementById("companyDialogTitle").textContent = "Editar empresa";
            document.querySelector("#companyDialog .dialog-heading p").textContent =
                "Actualize os dados da empresa. A conta de administrador não será alterada.";
            saveCompanyButton.textContent = "Guardar alterações";
            companyDialog.showModal();
            companyName.focus();
            return;
        }

        if (!button.dataset.deleteCompany
            || !window.confirm(`Eliminar a subsidiária ${company.name}? Só empresas vazias podem ser eliminadas.`)) {
            return;
        }
        try {
            await window.finoraApi.request(`/companies/${company.id}`, { method: "DELETE" });
            await loadCompanies();
            showToast("Empresa eliminada.");
        } catch (error) {
            showToast(error.message);
        }
    });
    document.getElementById("closeCompanyDialog").addEventListener("click", () => companyDialog.close());
    document.getElementById("cancelCompanyDialog").addEventListener("click", () => companyDialog.close());
    companyDialog.addEventListener("click", (event) => {
        if (event.target === companyDialog) companyDialog.close();
    });
    [companyName, companyTaxNumber, adminEmail].forEach((input) => {
        input.addEventListener("input", () => input.setCustomValidity(""));
    });

    companyForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!window.finoraAuth.user.permissions.includes("companies.manage")) return;
        clearValidationErrors();
        saveCompanyButton.disabled = true;
        try {
            await loadCompanies();
            const existingByName = companies.find((company) =>
                company.id !== editingCompanyId
                && company.name.trim().toLocaleLowerCase()
                    === companyName.value.trim().toLocaleLowerCase());
            if (existingByName) {
                companyName.setCustomValidity(`Esta empresa já existe: ${existingByName.name}.`);
                companyName.reportValidity();
                return;
            }

            const taxNumber = normalizeIdentifier(companyTaxNumber.value);
            const existingByTaxNumber = taxNumber && companies.find((company) =>
                company.id !== editingCompanyId
                && normalizeIdentifier(company.taxNumber || "") === taxNumber);
            if (existingByTaxNumber) {
                companyTaxNumber.setCustomValidity(
                    `Este NIF já pertence à empresa ${existingByTaxNumber.name}.`,
                );
                companyTaxNumber.reportValidity();
                return;
            }

            const companyData = {
                name: companyName.value.trim(),
                taxNumber: companyTaxNumber.value.trim() || null,
                email: companyEmail.value.trim() || null,
                phone: companyPhone.value.trim() || null,
            };
            if (editingCompanyId !== null) {
                await window.finoraApi.request(`/companies/${editingCompanyId}`, {
                    method: "PUT",
                    body: JSON.stringify(companyData),
                });
                await loadCompanies();
                showToast("Empresa actualizada.");
            } else {
                const response = await window.finoraApi.request("/companies", {
                    method: "POST",
                    body: JSON.stringify({
                        ...companyData,
                        adminFullName: adminFullName.value.trim(),
                        adminEmail: adminEmail.value.trim(),
                        adminPassword: adminPassword.value,
                    }),
                });
                const parentCompany = companies.find((company) =>
                    company.id === window.finoraAuth.user.companyId);
                companies = [...companies, {
                    ...response.data,
                    hierarchyDepth: parentCompany ? parentCompany.hierarchyDepth + 1 : 1,
                }];
                renderCompanies();
                showToast("Empresa criada com a conta do administrador principal.");
            }
            companyDialog.close();
            companyForm.reset();
            editingCompanyId = null;
        } catch (error) {
            if (error.code === "duplicate_company") {
                companyName.setCustomValidity("Já existe uma empresa com este nome ou NIF.");
                companyName.reportValidity();
            } else if (error.code === "duplicate_user") {
                adminEmail.setCustomValidity("Este e-mail já está registado numa conta.");
                adminEmail.reportValidity();
            } else {
                companyFormFeedback.textContent = error.message;
                showToast(error.message);
            }
        } finally {
            saveCompanyButton.disabled = false;
        }
    });

    window.finoraAuth.ready
        .then(loadCompanies)
        .catch((error) => showToast(error.message));
})();
