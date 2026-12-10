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
    const companyRows = document.getElementById("companyRows");
    const companyToast = document.getElementById("companyToast");
    const saveCompanyButton = document.getElementById("saveCompany");
    let companies = [];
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
        row.append(nameCell, taxNumber, email, phone, parent);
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
        companyForm.reset();
        clearValidationErrors();
        companyDialog.showModal();
        companyName.focus();
    }

    document.getElementById("createCompanyButton").addEventListener("click", openCompanyDialog);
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
                company.name.trim().toLocaleLowerCase() === companyName.value.trim().toLocaleLowerCase());
            if (existingByName) {
                companyName.setCustomValidity(`Esta empresa já existe: ${existingByName.name}.`);
                companyName.reportValidity();
                return;
            }

            const taxNumber = normalizeIdentifier(companyTaxNumber.value);
            const existingByTaxNumber = taxNumber && companies.find((company) =>
                normalizeIdentifier(company.taxNumber || "") === taxNumber);
            if (existingByTaxNumber) {
                companyTaxNumber.setCustomValidity(
                    `Este NIF já pertence à empresa ${existingByTaxNumber.name}.`,
                );
                companyTaxNumber.reportValidity();
                return;
            }

            const response = await window.finoraApi.request("/companies", {
                method: "POST",
                body: JSON.stringify({
                    name: companyName.value.trim(),
                    taxNumber: companyTaxNumber.value.trim() || null,
                    email: companyEmail.value.trim() || null,
                    phone: companyPhone.value.trim() || null,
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
            companyDialog.close();
            companyForm.reset();
            showToast("Empresa criada com a conta do administrador principal.");
        } catch (error) {
            if (error.code === "duplicate_company") {
                companyName.setCustomValidity("Já existe uma empresa com este nome ou NIF.");
                companyName.reportValidity();
            } else if (error.code === "duplicate_user") {
                adminEmail.setCustomValidity("Este e-mail já está registado numa conta.");
                adminEmail.reportValidity();
            } else {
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
