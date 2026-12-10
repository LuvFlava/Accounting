(() => {
  const pageRoutes = {
    dashboard: ["dashboard.view", "dashboard.html"],
    "contabilidade-dashboard": ["dashboard.view", "dashboard.html"],
    "contabilidade-operations": ["dashboard.view", "dashboard.html"],
    "contabilidade-reports": ["dashboard.view", "dashboard.html"],
    "contabilidade-team": ["dashboard.view", "dashboard.html"],
    "logistica-dashboard": ["dashboard.view", "dashboard.html"],
    "logistica-operations": ["dashboard.view", "dashboard.html"],
    "logistica-reports": ["dashboard.view", "dashboard.html"],
    "logistica-team": ["dashboard.view", "dashboard.html"],
    "rh-dashboard": ["dashboard.view", "dashboard.html"],
    "rh-operations": ["dashboard.view", "dashboard.html"],
    "rh-reports": ["dashboard.view", "dashboard.html"],
    "rh-team": ["dashboard.view", "dashboard.html"],
    facturas: ["invoices.view", "facturas.html"],
    clientes: ["clients.view", "clientes.html"],
    empresas: ["companies.view", "empresas.html"],
    produtos: ["products.view", "produtos.html"],
    pagamentos: ["payments.view", "pagamentos.html"],
    subscricoes: ["subscriptions.view", "subscricoes.html"],
    logistica: ["logistics.view", "logistica.html"],
    agt: ["agt.view", "agt.html"],
    relatorios: ["reports.view", "relatorios.html"],
    history: ["history.view", "history.html"],
    notifications: ["dashboard.view", "notifications.html"],
    workflow: ["workflows.view", "workflow.html"],
    "workflow-builder": ["workflows.manage", "workflow-builder.html"],
    utilizadores: ["users.view", "../utilizadores.html"],
    "utilizadores-clientes": ["client_users.view", "utilizadores-clientes.html"],
    opcoes: ["settings.view", "opcoes.html"],
  };
  const permissionOrder = [
    "dashboard", "facturas", "clientes", "produtos", "pagamentos", "subscricoes",
    "logistica", "agt", "relatorios", "workflow", "utilizadores", "utilizadores-clientes",
    "empresas",
  ];
  const clientWorkspacePermissions = [
    "dashboard.view", "clients.view", "clients.manage", "invoices.view",
    "payments.view", "subscriptions.view", "portal.view",
  ];
  const demoRequested = new URLSearchParams(window.location.search).get("demo") === "1";
  const demoAppPath = window.location.pathname.toLocaleLowerCase().includes("/admin/");
  const localDemoHosts = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
  const isLocalDemo = demoRequested && demoAppPath
    && (window.location.protocol === "file:"
      || localDemoHosts.has(window.location.hostname.toLocaleLowerCase()));
  let navigationObserver;

  function hasPermission(user, permission) {
    return user.permissions.includes(permission)
      || (permission.endsWith(".view")
        && user.permissions.includes(`${permission.slice(0, -5)}.manage`));
  }

  function loginUrl(includeNext = true) {
    const url = new URL("../../Login/login.html", window.location.href);
    if (includeNext) {
      url.searchParams.set("next", `${window.location.pathname}${window.location.search}`);
    }
    return url.href;
  }

  function redirectToFirstAllowedPage(user) {
    const target = permissionOrder
      .map((page) => pageRoutes[page])
      .find(([permission]) => hasPermission(user, permission));
    if (target) {
      const currentFolder = window.location.pathname.split("/").filter(Boolean).slice(-2, -1)[0];
      const targetPath = currentFolder?.toLocaleLowerCase() === "admin"
        ? `Faturacao/${target[1]}`
        : target[1];
      window.location.replace(new URL(targetPath, window.location.href).href);
      return;
    }
    window.location.replace(loginUrl());
  }

  function updateNavigation(user) {
    document.querySelectorAll("[data-page]").forEach((link) => {
      const route = pageRoutes[link.dataset.page];
      if (route) link.hidden = !hasPermission(user, route[0]);
    });
    document.querySelectorAll(".nav-group").forEach((group) => {
      const links = [...group.querySelectorAll("[data-page]")];
      if (links.length && links.every((link) => link.hidden)) group.hidden = true;
    });
    document.querySelectorAll(".settings-menu").forEach((group) => {
      const links = [...group.querySelectorAll("[data-page]")];
      if (links.length && links.every((link) => link.hidden)) group.hidden = true;
    });
    applyPermissionVisibility(document);
    navigationObserver?.disconnect();
    navigationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) applyPermissionVisibility(node);
      }));
    });
    navigationObserver.observe(document.body, { childList: true, subtree: true });
  }

  function applyPermissionVisibility(root) {
    const guarded = [];
    if (root.matches?.("[data-requires-permission]")) guarded.push(root);
    guarded.push(...(root.querySelectorAll?.("[data-requires-permission]") || []));
    guarded.forEach((element) => {
      const required = element.dataset.requiresPermission;
      const granted = window.finoraAuth.user.permissions.includes(required)
        || (required.endsWith(".view")
          && window.finoraAuth.user.permissions.includes(`${required.slice(0, -5)}.manage`));
      element.hidden = !granted;
    });
  }

  function applyRouteVisibility(root) {
    root.querySelectorAll?.("[data-page]").forEach((link) => {
      const route = pageRoutes[link.dataset.page];
      if (route) link.hidden = !hasPermission(window.finoraAuth.user, route[0]);
    });
    applyPermissionVisibility(root);
  }

  function updateIdentity(user) {
    document.querySelectorAll(".user-profile strong, .topbar .user-name").forEach((node) => {
      node.textContent = user.fullName;
    });
    document.querySelectorAll(".user-profile small").forEach((node) => {
      node.textContent = user.profileName || (user.clientId ? "Cliente" : "Utilizador");
    });
    const initials = user.fullName.trim().split(/\s+/).slice(0, 2)
      .map((part) => part[0] || "").join("").toLocaleUpperCase();
    document.querySelectorAll(".user-profile .avatar, .top-avatar").forEach((node) => {
      node.textContent = initials;
      node.setAttribute("aria-label", `Perfil de ${user.fullName}`);
    });
  }

  function showDemoBanner() {
    let banner = document.getElementById("demoModeBanner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "demoModeBanner";
      banner.className = "demo-mode-banner";
      banner.setAttribute("role", "status");
      banner.textContent = "Modo de demonstração local — dados fictícios; as alterações não são guardadas.";
      const host = document.querySelector(".dashboard-main, .department-main, .page-content, main");
      (host || document.body).prepend(banner);
    }
    banner.hidden = false;
  }

  function keepDemoNavigationLocal() {
    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!link || link.download || (link.target && link.target !== "_self")) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin
        || !destination.pathname.toLocaleLowerCase().includes("/admin/")) return;
      destination.searchParams.set("demo", "1");
      link.href = destination.href;
    }, true);
  }

  async function loadSession() {
    if (demoRequested && demoAppPath) {
      if (!isLocalDemo) {
        document.documentElement.dataset.demoUnavailable = "true";
        document.documentElement.classList.remove("auth-pending");
        const message = document.createElement("main");
        message.className = "auth-error";
        message.setAttribute("role", "alert");
        const title = document.createElement("h1");
        title.textContent = "Modo de demonstração indisponível";
        const detail = document.createElement("p");
        detail.textContent = "A demonstração só pode ser aberta localmente.";
        message.append(title, detail);
        document.body.append(message);
        return null;
      }

      const permissions = [...new Set([
        ...Object.values(pageRoutes).map(([permission]) => permission),
        "portal.view", "client_users.manage",
      ])];
      const isClientPortal = window.location.pathname.toLocaleLowerCase()
        .endsWith("/client-portal.html");
      const user = {
        id: 0,
        fullName: "Demonstração local",
        email: "demo@example.invalid",
        profileName: "Modo de demonstração",
        clientId: isClientPortal ? 1 : null,
        permissions,
      };
      window.finoraAuth.user = user;
      document.documentElement.dataset.demoMode = "true";
      showDemoBanner();
      keepDemoNavigationLocal();
      document.querySelectorAll(".company-info strong").forEach((node) => {
        node.textContent = "Empresa de demonstração";
      });
      document.getElementById("companySwitcher")
        ?.setAttribute("aria-label", "Empresa atual: Empresa de demonstração");
      updateNavigation(user);
      updateIdentity(user);
      document.documentElement.classList.remove("auth-pending");
      return user;
    }

    try {
      const payload = await window.finoraApi.request("/auth/me");
      const user = payload.user;
      window.finoraAuth.user = user;
      const pathParts = window.location.pathname.split("/");
      const fileName = pathParts.pop().replace(/\.html$/i, "");
      const directoryName = pathParts.pop().toLocaleLowerCase();
      const sectionPageName = `${directoryName}-${fileName}`;
      const departmentDashboardName = `${directoryName}-dashboard`;
      const pageName = fileName === "dashboard" && pageRoutes[departmentDashboardName]
        ? departmentDashboardName
        : pageRoutes[sectionPageName] ? sectionPageName : fileName;
      if (user.clientId !== null && user.clientId !== undefined && pageName !== "client-portal") {
        window.location.replace(new URL("../Faturacao/client-portal.html", window.location.href).href);
        return null;
      }
      if (pageName === "client-portal") {
        if (user.clientId == null
          || !clientWorkspacePermissions.some((permission) => hasPermission(user, permission))) {
          redirectToFirstAllowedPage(user);
          return null;
        }
      } else {
        const route = pageRoutes[pageName];
        if (!route || !hasPermission(user, route[0])) {
          redirectToFirstAllowedPage(user);
          return null;
        }
      }
      updateNavigation(user);
      updateIdentity(user);
      document.documentElement.classList.remove("auth-pending");
      return user;
    } catch (error) {
      if (error.status === 401) {
        window.location.replace(loginUrl());
        return null;
      }
      document.documentElement.classList.remove("auth-pending");
      const message = document.createElement("main");
      message.className = "auth-error";
      message.setAttribute("role", "alert");
      const title = document.createElement("h1");
      title.textContent = "Não foi possível verificar o acesso";
      const detail = document.createElement("p");
      detail.textContent = window.finoraTranslate?.(error.message) || error.message;
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = "Tentar novamente";
      retry.addEventListener("click", () => window.location.reload());
      message.append(title, detail, retry);
      document.body.replaceChildren(message);
      return null;
    }
  }

  window.finoraAuth = {
    isDemo: isLocalDemo,
    isDemoUnavailable: demoRequested && demoAppPath && !isLocalDemo,
    ready: null,
    user: null,
    applyPermissions: applyRouteVisibility,
    logout: async () => {
      if (isLocalDemo) {
        window.location.replace(loginUrl(false));
        return;
      }
      await window.finoraApi.request("/auth/logout", { method: "POST" });
      window.location.replace(loginUrl(false));
    },
  };
  window.finoraAuth.ready = loadSession();

  window.addEventListener("pagehide", (event) => {
    if (event.persisted) document.documentElement.classList.add("auth-pending");
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    document.documentElement.classList.add("auth-pending");
    window.finoraAuth.ready = loadSession();
  });
})();
