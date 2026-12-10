(() => {
const sidebar = document.getElementById("sidebar") || document.querySelector(".department-sidebar");
const dashboardShell = document.querySelector(".dashboard-shell");
const pathParts = window.location.pathname.split("/");
const pageName = pathParts.pop().replace(/\.html$/i, "");
const currentFolder = pathParts.pop();
const isBillingPage = currentFolder === "Faturacao";
const isAdminRootPage = currentFolder === "Admin";
const billingPath = isBillingPage ? "" : isAdminRootPage ? "Faturacao/" : "../Faturacao/";
const departments = [
    { folder: "Faturacao", name: "Faturação", mark: "F" },
    { folder: "Contabilidade", name: "Contabilidade", mark: "C" },
    { folder: "Logistica", name: "Logística", mark: "L" },
    { folder: "RH", name: "RH", mark: "RH" },
];
const currentDepartment = isAdminRootPage
    ? { folder: "Admin", name: "Administração", mark: "A" }
    : departments.find((department) => department.folder === currentFolder) || departments[0];
const companyName = window.finoraAuth?.isDemo ? "Empresa de demonstração" : "St. Andrews";
const departmentPages = {
    Contabilidade: [
        ["dashboard", "Dashboard", "dashboard.html", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
        ["operations", "Lançamentos", "operations.html", "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"],
        ["reports", "Relatórios", "reports.html", "M4 19V5M4 19h17M8 15l4-4 3 2 5-7"],
        ["team", "Equipa", "team.html", "M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20v-1a6 6 0 0 1 12 0v1"],
    ],
    Logistica: [
        ["dashboard", "Dashboard", "dashboard.html", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
        ["operations", "Operações", "operations.html", "M3 6h12v11H3zM15 10h4l3 3v4h-7zM7 19h.01M18 19h.01"],
        ["reports", "Relatórios", "reports.html", "M4 19V5M4 19h17M8 15l4-4 3 2 5-7"],
        ["team", "Equipa", "team.html", "M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20v-1a6 6 0 0 1 12 0v1"],
    ],
    RH: [
        ["dashboard", "Dashboard", "dashboard.html", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
        ["operations", "Colaboradores", "operations.html", "M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20v-1a6 6 0 0 1 12 0v1"],
        ["reports", "Relatórios", "reports.html", "M4 19V5M4 19h17M8 15l4-4 3 2 5-7"],
        ["team", "Processos", "team.html", "M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"],
    ],
};
const departmentNavigationMarkup = `
        <nav class="side-nav" aria-label="Navegação principal">
          ${(departmentPages[currentFolder] || []).map(([page, label, href, icon]) => `
            <a class="nav-link" data-department-page="${page}" href="${href}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}" /></svg>
              ${label}
            </a>`).join("")}
        </nav>`;
const rootNavigationMarkup = `
        <nav class="side-nav" aria-label="Navegação principal">
          ${departments.map((department) => `
            <a class="nav-link" data-page="dashboard" href="${department.folder}/dashboard.html">
              <span class="department-switcher-icon" aria-hidden="true">${department.mark}</span>
              ${department.name}
            </a>`).join("")}
          <a class="nav-link" data-page="history" href="Faturacao/history.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            Histórico
          </a>
        </nav>`;
const departmentOptionsMarkup = departments.map((department) => {
    const isCurrent = department.folder === currentFolder;
    const href = isCurrent
        ? "dashboard.html"
        : `${isAdminRootPage ? "" : "../"}${department.folder}/dashboard.html`;
    return `<a class="department-option${isCurrent ? " is-selected" : ""}" href="${href}" role="menuitem"${isCurrent ? ' aria-current="page"' : ""}><span class="department-option-icon">${department.mark}</span>${department.name}</a>`;
}).join("");

if (sidebar && dashboardShell) {
    sidebar.id = "sidebar";
    sidebar.classList.remove("department-sidebar");
    sidebar.classList.add("sidebar");
    document.querySelector(".department-main")?.classList.add("dashboard-main");
    if (!document.getElementById("mobileMenu")) {
        const mobileMenu = document.createElement("button");
        mobileMenu.className = "mobile-menu";
        mobileMenu.id = "mobileMenu";
        mobileMenu.type = "button";
        mobileMenu.setAttribute("aria-label", "Abrir menu");
        mobileMenu.setAttribute("aria-expanded", "false");
        mobileMenu.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>';
        document.querySelector(".department-topbar")?.prepend(mobileMenu);
    }
    sidebar.innerHTML = `
        <div class="sidebar-header">
          <a class="brand" href="${isAdminRootPage ? "../Index.html" : "../../Index.html"}" aria-label="Finora - início">
            <img class="brand-symbol" src="../../Login/assets/finora-logo.png" alt="" />
            <img class="brand-wordmark" src="../../Login/assets/finora-wordmark.png" alt="Finora" />
          </a>
          <button class="sidebar-toggle" id="sidebarToggle" type="button" aria-label="Recolher painel" aria-controls="sidebar" aria-expanded="true" title="Recolher painel">
            <img src="${isAdminRootPage ? "Faturacao/assets/interface.png" : "../Faturacao/assets/interface.png"}" alt="" />
          </button>
        </div>

        <div class="company-menu">
          <button class="company-switcher" id="companySwitcher" type="button" aria-label="Empresa atual: ${companyName}" aria-haspopup="menu" aria-expanded="false" aria-controls="companyMenu">
            <span class="company-monogram">STA</span>
            <span class="company-info"><strong>${companyName}</strong><small>Empresa de Faturação</small></span>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
          </button>
          <div class="company-dropdown" id="companyMenu" role="menu" hidden>
            <p class="company-dropdown-label">Empresa seleccionada</p>
            <button class="company-option is-selected" type="button" role="menuitemradio" aria-checked="true">
              <span class="company-monogram">STA</span>
              <span class="company-info"><strong>${companyName}</strong><small>Empresa de Faturação</small></span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
            </button>
            <div class="company-dropdown-divider"></div>
            <a class="company-manage" href="${billingPath}empresas.html" role="menuitem">Gerir empresas</a>
          </div>
        </div>

        ${isBillingPage ? `
        <nav class="side-nav" aria-label="Navegação principal">
          <a class="nav-link" data-page="dashboard" href="dashboard.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></svg>
            Dashboard
          </a>
          <div class="nav-group" id="clientsGroup">
            <div class="nav-group-heading">
              <a class="nav-link" data-page="clientes" href="clientes.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1zM16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20h-3" /></svg>
                Clientes
              </a>
              <button class="nav-group-toggle" id="clientsMenuToggle" type="button" aria-label="Abrir submenu de clientes" aria-expanded="false" aria-controls="clientsSubmenu">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
              </button>
            </div>
            <div class="settings-submenu" id="clientsSubmenu" role="group" aria-label="Empresas e utilizadores" hidden>
              <a class="settings-submenu-link" data-page="empresas" href="empresas.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h1m4 0h1m-6 4h1m4 0h1m-4 7v-4h2v4" /></svg>
                <span>Empresas</span>
              </a>
              <a class="settings-submenu-link" data-page="utilizadores-clientes" href="utilizadores-clientes.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1zM16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20h-3" /></svg>
                <span>Utilizadores</span>
              </a>
            </div>
          </div>
          <a class="nav-link" data-page="facturas" href="facturas.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 12h7M9 16h7" /></svg>
            Facturas <small>24</small>
          </a>
          <div class="nav-group" id="logisticsGroup">
            <button class="nav-link settings-menu-toggle" id="logisticsMenuToggle" type="button" aria-label="Logística" aria-expanded="false" aria-controls="logisticsSubmenu">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h12v11H3zM15 10h4l3 3v4h-7z" /><circle cx="7.5" cy="19" r="1.5" /><circle cx="18.5" cy="19" r="1.5" /></svg>
              Logística
              <svg class="submenu-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
            </button>
            <div class="settings-submenu" id="logisticsSubmenu" role="group" aria-label="Atalhos de logística" hidden>
              <a class="settings-submenu-link" data-page="logistica" href="logistica.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5" /></svg>
                <span>Visão geral</span>
              </a>
              <a class="settings-submenu-link" data-page="produtos" href="produtos.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 7 8-4 8 4-8 4zM4 7v10l8 4 8-4V7M12 11v10" /></svg>
                <span>Produtos</span>
              </a>
            </div>
          </div>
          <a class="nav-link" data-page="agt" href="agt.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 12h7M9 16h7" /></svg>
            AGT <small class="nav-caption">Em breve</small>
          </a>
          <a class="nav-link" data-page="notifications" href="notifications.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
            Notificações
          </a>
          <div class="nav-group" id="subscriptionsGroup">
            <button class="nav-link settings-menu-toggle" id="subscriptionsMenuToggle" type="button" aria-label="Subscrições" aria-expanded="false" aria-controls="subscriptionsSubmenu">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3" /><path d="M17 8a6 6 0 0 1 2 4M7 16a6 6 0 0 1-2-4" /></svg>
              Subscrições
              <svg class="submenu-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
            </button>
            <div class="settings-submenu" id="subscriptionsSubmenu" role="group" aria-label="Subscrições e pagamentos" hidden>
              <a class="settings-submenu-link" data-page="subscricoes" href="subscricoes.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3" /><path d="M17 8a6 6 0 0 1 2 4M7 16a6 6 0 0 1-2-4" /></svg>
                <span>Visão geral</span>
              </a>
              <a class="settings-submenu-link" data-page="pagamentos" href="pagamentos.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></svg>
                <span>Pagamentos</span>
              </a>
            </div>
          </div>
          <div class="nav-group" id="reportsGroup">
            <div class="nav-group-heading">
              <a class="nav-link" data-page="relatorios" href="relatorios.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h17M8 15l4-4 3 2 5-7" /></svg>
                Relatórios <small class="nav-caption">Em breve</small>
              </a>
              <button class="nav-group-toggle" id="reportsMenuToggle" type="button" aria-label="Abrir submenu de relatórios" aria-expanded="false" aria-controls="reportsSubmenu">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
              </button>
            </div>
            <div class="settings-submenu" id="reportsSubmenu" role="group" aria-label="Atalhos de relatórios" hidden>
              <a class="settings-submenu-link" data-page="relatorios" href="relatorios.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h17M8 15l4-4 3 2 5-7" /></svg>
                <span>Visão geral</span>
              </a>
              <a class="settings-submenu-link" data-page="facturas" href="facturas.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7" /></svg>
                <span>Facturas</span>
              </a>
              <a class="settings-submenu-link" data-page="pagamentos" href="pagamentos.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></svg>
                <span>Pagamentos</span>
              </a>
            </div>
          </div>
          <a class="nav-link" data-page="history" href="history.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            Histórico
          </a>
        </nav>` : isAdminRootPage ? rootNavigationMarkup : departmentNavigationMarkup}

        <div class="sidebar-bottom">
          <div class="settings-menu">
            <button class="nav-link settings-menu-toggle" id="settingsMenuToggle" type="button" aria-label="Opções" aria-expanded="false" aria-controls="settingsSubmenu">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4L7.1 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" /></svg>
              Opções
              <svg class="submenu-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
            </button>
            <div class="settings-submenu" id="settingsSubmenu" role="group" aria-label="Opções" hidden>
              <a class="settings-submenu-link" data-page="workflow" href="${billingPath}workflow.html">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7" height="6" rx="1" /><rect x="14" y="14" width="7" height="6" rx="1" /><path d="M10 7h3a2 2 0 0 1 2 2v5M14 17h-3a2 2 0 0 1-2-2v-5" /></svg>
                <span>Workflow</span>
              </a>
              <a class="settings-submenu-link" data-page="utilizadores" href="${isAdminRootPage ? "utilizadores.html" : "../utilizadores.html"}">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1zM16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20h-3" /></svg>
                <span>Utilizadores e permissões</span>
              </a>
            </div>
          </div>
          <a class="nav-link" href="mailto:billing@finora.ao">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M9.6 9a2.5 2.5 0 1 1 4.2 1.8c-1.1 1-1.8 1.2-1.8 2.7M12 17h.01" /></svg>
            Ajuda e suporte
          </a>
          <div class="department-menu">
            <button class="department-switcher" id="departmentSwitcher" type="button" aria-label="${currentDepartment.name}, escolher departamento" aria-haspopup="menu" aria-expanded="false" aria-controls="departmentMenu">
              <span class="department-switcher-icon" aria-hidden="true">${currentDepartment.mark}</span>
              <span><strong>${currentDepartment.name}</strong><small>Departamento actual</small></span>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
            </button>
            <div class="department-dropdown" id="departmentMenu" role="menu" aria-label="Escolher departamento" hidden>
              <p class="company-dropdown-label">Escolher departamento</p>
              ${departmentOptionsMarkup}
            </div>
          </div>
        </div>`;

    const activeLink = isBillingPage || isAdminRootPage
        ? sidebar.querySelector(`[data-page="${pageName}"]`)
        : sidebar.querySelector(`[data-department-page="${pageName}"]`);
    if (activeLink) {
        activeLink.classList.add("is-active");
        activeLink.setAttribute("aria-current", "page");
    }

    const settingsSubmenu = document.getElementById("settingsSubmenu");
    const settingsMenuToggle = document.getElementById("settingsMenuToggle");
    if (pageName === "workflow" || pageName === "workflow-builder" || pageName === "utilizadores") {
        settingsSubmenu.hidden = false;
        settingsMenuToggle.setAttribute("aria-expanded", "true");
    }

    const clientsSubmenu = document.getElementById("clientsSubmenu");
    const clientsMenuToggle = document.getElementById("clientsMenuToggle");
    if (clientsSubmenu && (pageName === "empresas" || pageName === "clientes" || pageName === "utilizadores-clientes")) {
        clientsSubmenu.hidden = false;
        clientsMenuToggle.setAttribute("aria-expanded", "true");
    }

    const logisticsSubmenu = document.getElementById("logisticsSubmenu");
    const logisticsMenuToggle = document.getElementById("logisticsMenuToggle");
    if (logisticsSubmenu && (pageName === "logistica" || pageName === "produtos")) {
        logisticsSubmenu.hidden = false;
        logisticsMenuToggle.setAttribute("aria-expanded", "true");
    }

    const subscriptionsSubmenu = document.getElementById("subscriptionsSubmenu");
    const subscriptionsMenuToggle = document.getElementById("subscriptionsMenuToggle");
    if (subscriptionsSubmenu && (pageName === "subscricoes" || pageName === "pagamentos")) {
        subscriptionsSubmenu.hidden = false;
        subscriptionsMenuToggle.setAttribute("aria-expanded", "true");
    }

    const reportsSubmenu = document.getElementById("reportsSubmenu");
    const reportsMenuToggle = document.getElementById("reportsMenuToggle");
    if (reportsSubmenu && pageName === "relatorios") {
        reportsSubmenu.hidden = false;
        reportsMenuToggle.setAttribute("aria-expanded", "true");
    }

    const companySwitcher = document.getElementById("companySwitcher");
    const companyMenu = document.getElementById("companyMenu");
    const departmentSwitcher = document.getElementById("departmentSwitcher");
    const departmentMenu = document.getElementById("departmentMenu");

    function closeCompanyMenu() {
        companyMenu.hidden = true;
        companySwitcher.setAttribute("aria-expanded", "false");
    }

    function closeDepartmentMenu() {
        departmentMenu.hidden = true;
        departmentSwitcher.setAttribute("aria-expanded", "false");
    }

    function closeSubmenu(toggle, submenu) {
        if (!toggle || !submenu) return;
        submenu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
    }

    document.getElementById("sidebarToggle").addEventListener("click", function (event) {
        const isCollapsed = dashboardShell.classList.toggle("is-sidebar-collapsed");
        const label = isCollapsed ? "Expandir painel" : "Recolher painel";
        event.currentTarget.setAttribute("aria-expanded", String(!isCollapsed));
        event.currentTarget.setAttribute("aria-label", label);
        event.currentTarget.title = label;
        if (isCollapsed) {
            closeCompanyMenu();
            closeDepartmentMenu();
        }
    });

    companySwitcher.addEventListener("click", function () {
        const isOpening = companyMenu.hidden;
        companyMenu.hidden = !isOpening;
        companySwitcher.setAttribute("aria-expanded", String(isOpening));
        closeDepartmentMenu();
    });

    departmentSwitcher.addEventListener("click", function () {
        const isOpening = departmentMenu.hidden;
        departmentMenu.hidden = !isOpening;
        departmentSwitcher.setAttribute("aria-expanded", String(isOpening));
        closeCompanyMenu();
    });

    settingsMenuToggle.addEventListener("click", function () {
        const isOpening = settingsSubmenu.hidden;
        settingsSubmenu.hidden = !isOpening;
        settingsMenuToggle.setAttribute("aria-expanded", String(isOpening));
        if (isOpening) {
            closeCompanyMenu();
            closeSubmenu(clientsMenuToggle, clientsSubmenu);
            closeSubmenu(logisticsMenuToggle, logisticsSubmenu);
            closeSubmenu(subscriptionsMenuToggle, subscriptionsSubmenu);
            closeSubmenu(reportsMenuToggle, reportsSubmenu);
        }
    });

    clientsMenuToggle?.addEventListener("click", function () {
        const isOpening = clientsSubmenu.hidden;
        clientsSubmenu.hidden = !isOpening;
        clientsMenuToggle.setAttribute("aria-expanded", String(isOpening));
        if (isOpening) {
            closeCompanyMenu();
            closeSubmenu(settingsMenuToggle, settingsSubmenu);
            closeSubmenu(logisticsMenuToggle, logisticsSubmenu);
            closeSubmenu(subscriptionsMenuToggle, subscriptionsSubmenu);
            closeSubmenu(reportsMenuToggle, reportsSubmenu);
        }
    });

    logisticsMenuToggle?.addEventListener("click", function () {
        const isOpening = logisticsSubmenu.hidden;
        logisticsSubmenu.hidden = !isOpening;
        logisticsMenuToggle.setAttribute("aria-expanded", String(isOpening));
        if (isOpening) {
            closeCompanyMenu();
            closeSubmenu(settingsMenuToggle, settingsSubmenu);
            closeSubmenu(clientsMenuToggle, clientsSubmenu);
            closeSubmenu(subscriptionsMenuToggle, subscriptionsSubmenu);
            closeSubmenu(reportsMenuToggle, reportsSubmenu);
        }
    });

    subscriptionsMenuToggle?.addEventListener("click", function () {
        const isOpening = subscriptionsSubmenu.hidden;
        subscriptionsSubmenu.hidden = !isOpening;
        subscriptionsMenuToggle.setAttribute("aria-expanded", String(isOpening));
        if (isOpening) {
            closeCompanyMenu();
            closeSubmenu(settingsMenuToggle, settingsSubmenu);
            closeSubmenu(clientsMenuToggle, clientsSubmenu);
            closeSubmenu(logisticsMenuToggle, logisticsSubmenu);
            closeSubmenu(reportsMenuToggle, reportsSubmenu);
        }
    });

    reportsMenuToggle?.addEventListener("click", function () {
        const isOpening = reportsSubmenu.hidden;
        reportsSubmenu.hidden = !isOpening;
        reportsMenuToggle.setAttribute("aria-expanded", String(isOpening));
        if (isOpening) {
            closeCompanyMenu();
            closeSubmenu(settingsMenuToggle, settingsSubmenu);
            closeSubmenu(clientsMenuToggle, clientsSubmenu);
            closeSubmenu(logisticsMenuToggle, logisticsSubmenu);
            closeSubmenu(subscriptionsMenuToggle, subscriptionsSubmenu);
        }
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".company-menu")) closeCompanyMenu();
        if (!event.target.closest(".department-menu")) closeDepartmentMenu();
        if (!event.target.closest(".settings-menu")) {
            closeSubmenu(settingsMenuToggle, settingsSubmenu);
        }
        if (!event.target.closest(".nav-group")) {
            closeSubmenu(clientsMenuToggle, clientsSubmenu);
            closeSubmenu(reportsMenuToggle, reportsSubmenu);
            closeSubmenu(logisticsMenuToggle, logisticsSubmenu);
            closeSubmenu(subscriptionsMenuToggle, subscriptionsSubmenu);
        }
        if (window.innerWidth <= 820 && event.target.closest(".side-nav a")) {
            sidebar.classList.remove("is-open");
            document.getElementById("mobileMenu").setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape") return;
        if (!companyMenu.hidden) {
            closeCompanyMenu();
            companySwitcher.focus();
        }
        if (!departmentMenu.hidden) {
            closeDepartmentMenu();
            departmentSwitcher.focus();
        }
        if (!settingsSubmenu.hidden) {
            closeSubmenu(settingsMenuToggle, settingsSubmenu);
            settingsMenuToggle.focus();
        }
        if (clientsSubmenu && !clientsSubmenu.hidden) {
            closeSubmenu(clientsMenuToggle, clientsSubmenu);
            clientsMenuToggle.focus();
        }
        if (reportsSubmenu && !reportsSubmenu.hidden) {
            closeSubmenu(reportsMenuToggle, reportsSubmenu);
            reportsMenuToggle.focus();
        }
        if (logisticsSubmenu && !logisticsSubmenu.hidden) {
            closeSubmenu(logisticsMenuToggle, logisticsSubmenu);
            logisticsMenuToggle.focus();
        }
        if (subscriptionsSubmenu && !subscriptionsSubmenu.hidden) {
            closeSubmenu(subscriptionsMenuToggle, subscriptionsSubmenu);
            subscriptionsMenuToggle.focus();
        }
    });

    document.getElementById("mobileMenu")?.addEventListener("click", function (event) {
        const isOpen = sidebar.classList.toggle("is-open");
        event.currentTarget.setAttribute("aria-expanded", String(isOpen));
    });

    window.finoraAuth?.ready.then(function (user) {
        if (!user) return;
        window.finoraAuth.applyPermissions(sidebar);
        document.querySelectorAll(".nav-group, .settings-menu").forEach((group) => {
            const links = [...group.querySelectorAll("[data-page]")];
            if (links.length && links.every((link) => link.hidden)) group.hidden = true;
        });
    });
}
})();
