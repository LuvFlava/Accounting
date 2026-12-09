(() => {
    const engine = window.FinoraWorkflowEngine;
    const stage = document.getElementById("workflowStage");
    const scaler = document.getElementById("workflowStageScaler");
    const viewport = document.getElementById("workflowViewport");
    const canvasArea = document.querySelector(".workflow-canvas-area");
    const nodeLayer = document.getElementById("workflowNodes");
    const connectionLayer = document.getElementById("workflowConnections");
    const status = document.getElementById("builderStatus");
    const toast = document.getElementById("pageToast");
    const paletteGroups = [
        {
            title: "Eventos",
            entries: [
                ["start", "Evento de início", "event"], ["intermediate", "Evento intermédio / limite", "event"],
                ["end", "Evento de fim", "event"], ["message-start", "Evento inicial de mensagem", "event"],
                ["timer-start", "Evento inicial de temporizador", "event"], ["conditional-start", "Evento inicial condicional", "event"],
                ["signal-start", "Evento inicial de sinal", "event"], ["message-catch", "Evento intermédio de captura de mensagem", "event"],
                ["message-throw", "Evento intermédio de envio de mensagem", "event"], ["timer-catch", "Evento intermédio de captura de temporizador", "event"],
                ["conditional-catch", "Evento intermédio de captura condicional", "event"], ["link-catch", "Evento intermédio de captura de ligação", "event"],
                ["link-throw", "Evento intermédio de envio de ligação", "event"], ["message-boundary", "Evento limite de mensagem", "event"],
                ["error-boundary", "Evento limite de erro", "event"], ["cancel-boundary", "Evento limite de cancelamento", "event"],
                ["signal-boundary", "Evento limite de sinal", "event"], ["compensation-boundary", "Evento limite de compensação", "event"],
                ["terminate-end", "Evento de fim de terminação", "event"]
            ]
        },
        {
            title: "Actividades",
            entries: [
                ["task", "Tarefa", "task"], ["expanded-subprocess", "Sub-processo expandido", "subprocess"],
                ["subprocess", "Sub-processo", "subprocess"], ["user-task", "Tarefa de utilizador", "task"], ["service-task", "Tarefa de serviço", "task"],
                ["business-rule-task", "Tarefa de regra de negócio", "task"], ["script-task", "Tarefa de script", "task"]
            ]
        },
        {
            title: "Gateways",
            entries: [
                ["gateway", "Gateway", "gateway"],
                ["exclusive-gateway", "Gateway exclusivo", "gateway"], ["parallel-gateway", "Gateway paralelo", "gateway"],
                ["event-gateway", "Gateway baseado em eventos", "gateway"], ["ocr-gateway", "Gateway OCR", "gateway"]
            ]
        },
        {
            title: "Dados",
            entries: [
                ["data-object", "Referência de objecto de dados", "data"], ["data-store", "Referência de arquivo de dados", "data"]
            ]
        },
        {
            title: "Participantes",
            entries: [
                ["participant", "Pool / participante", "participant"], ["group", "Grupo", "group"]
            ]
        },
        {
            title: "Ferramentas",
            entries: [
                ["space-tool", "Activar ferramenta de espaço", "tool"], ["hand-tool", "Activar ferramenta mão", "tool"],
                ["lasso-tool", "Activar ferramenta laço", "tool"], ["connect-tool", "Activar ferramenta de ligação global", "tool"]
            ]
        }
    ];
    const entryByKey = new Map(paletteGroups.flatMap((group) => group.entries).map(([key, label, shape]) => [key, { key, label, shape }]));
    const params = new URLSearchParams(window.location.search);
    const editingId = params.get("workflow");
    let workflowId = editingId;
    let nodes = [];
    let edges = [];
    let selectedId = null;
    let selectedIds = new Set();
    let connectingFrom = null;
    let currentTool = "select";
    let zoom = 1;
    let toastTimer;
    let dragState = null;
    let panState = null;
    let lassoState = null;
    let spaceState = null;
    let suppressCanvasClick = false;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("is-visible");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3500);
    }

    function iconSvg(key) {
        const path = {
            start: '<circle cx="12" cy="12" r="8" />',
            intermediate: '<circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="6" />',
            end: '<circle cx="12" cy="12" r="8" stroke-width="3" />',
            "message-start": '<circle cx="12" cy="12" r="8" /><path d="M7 9h10v6H7zM7 9l5 4 5-4" />',
            "message-catch": '<circle cx="12" cy="12" r="8" /><path d="M7 9h10v6H7zM7 9l5 4 5-4" />',
            "message-throw": '<circle cx="12" cy="12" r="8" /><path d="M7 9h10v6H7zM7 9l5 4 5-4" fill="currentColor" />',
            "message-boundary": '<circle cx="12" cy="12" r="8" /><path d="M7 9h10v6H7zM7 9l5 4 5-4" />',
            "timer-start": '<circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2M10 3h4" />',
            "timer-catch": '<circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2M10 3h4" />',
            "conditional-start": '<circle cx="12" cy="12" r="8" /><path d="M8 9h8M8 12h8m-8 3h8" />',
            "conditional-catch": '<circle cx="12" cy="12" r="8" /><path d="M8 9h8M8 12h8m-8 3h8" />',
            "signal-start": '<circle cx="12" cy="12" r="8" /><path d="m12 7 5 9H7z" />',
            "signal-boundary": '<circle cx="12" cy="12" r="8" /><path d="m12 7 5 9H7z" />',
            "link-catch": '<circle cx="12" cy="12" r="8" /><path d="m9 8 6 4-6 4z" />',
            "link-throw": '<circle cx="12" cy="12" r="8" /><path d="m9 8 6 4-6 4z" fill="currentColor" />',
            "error-boundary": '<circle cx="12" cy="12" r="8" /><path d="m13 6-5 7h4l-1 5 5-7h-4z" />',
            "cancel-boundary": '<circle cx="12" cy="12" r="8" /><path d="m9 9 6 6m0-6-6 6" />',
            "compensation-boundary": '<circle cx="12" cy="12" r="8" /><path d="m16 8-5 4 5 4M10 8l-5 4 5 4" />',
            "terminate-end": '<circle cx="12" cy="12" r="8" fill="currentColor" />',
            task: '<rect x="4" y="5" width="16" height="14" rx="2" />',
            "user-task": '<rect x="4" y="5" width="16" height="14" rx="2" /><circle cx="12" cy="10" r="2" /><path d="M8.5 16a3.5 3.5 0 0 1 7 0" />',
            "service-task": '<rect x="4" y="5" width="16" height="14" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M12 7v2m0 6v2m5-5h-2m-6 0H7m8.5-3.5-1.4 1.4m-4.2 4.2-1.4 1.4m0-7 1.4 1.4m4.2 4.2 1.4 1.4" />',
            "business-rule-task": '<rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 9h8M8 12h3m2 0h3M8 15h8" />',
            "script-task": '<rect x="4" y="5" width="16" height="14" rx="2" /><path d="m9 10-2 2 2 2m6-4 2 2-2 2m-2-5-2 6" />',
            "expanded-subprocess": '<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 8h8m-8 3h8M12 14v4m-2-2h4" />',
            subprocess: '<rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h8m-8 3h8m-4 3v5m-2-2h4" />',
            gateway: '<path d="m12 3 9 9-9 9-9-9z" />',
            "exclusive-gateway": '<path d="m12 3 9 9-9 9-9-9zM8 8l8 8m0-8-8 8" />',
            "parallel-gateway": '<path d="m12 3 9 9-9 9-9-9zM12 7v10M7 12h10" />',
            "event-gateway": '<path d="m12 3 9 9-9 9-9-9z" /><circle cx="12" cy="12" r="4" />',
            "ocr-gateway": '<path d="m12 3 9 9-9 9-9-9z" /><text x="12" y="14.5" text-anchor="middle" font-size="6" fill="currentColor" stroke="none">OCR</text>',
            "data-object": '<path d="M6 3h8l4 4v14H6zM14 3v5h5" />',
            "data-store": '<ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />',
            participant: '<rect x="3" y="5" width="18" height="14" rx="1" /><path d="M8 5v14m4-10h5m-5 4h5" />',
            group: '<rect x="4" y="5" width="16" height="14" rx="3" stroke-dasharray="3 2" />',
            "space-tool": '<path d="M4 7V4h3m10 0h3v3M4 17v3h3m10 0h3v-3M8 8h8v8H8z" />',
            "hand-tool": '<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.7-2.9L3.8 15a1.5 1.5 0 0 1 2.4-1.8L8 15" />',
            "lasso-tool": '<path d="M12 4c5 0 9 2.7 9 6s-4 6-9 6-9-2.7-9-6 4-6 9-6Z" /><path d="M8 16c0 2 1 3 3 3s3-1 3-3" />',
            "connect-tool": '<circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="m9 11 6-4m-6 6 6 4" />'
        };
        return `<svg viewBox="0 0 24 24" aria-hidden="true">${path[key] || path.task}</svg>`;
    }

    function makePalette() {
        const palette = document.getElementById("workflowPalette");
        paletteGroups.forEach((group) => {
            const section = document.createElement("section");
            section.className = "workflow-palette-group";
            const heading = document.createElement("h2");
            heading.textContent = group.title;
            section.append(heading);
            group.entries.forEach(([key, label, shape]) => {
                const button = document.createElement("button");
                button.className = "workflow-palette-entry";
                button.type = "button";
                button.dataset.key = key;
                button.title = label;
                button.setAttribute("aria-label", label);
                button.innerHTML = iconSvg(key);
                const text = document.createElement("span");
                text.textContent = label;
                button.append(text);
                section.append(button);
            });
            palette.append(section);
        });
    }

    function nodeIcon(kind) {
        return iconSvg(kind);
    }

    function edgePath(edge) {
        const from = nodes.find((node) => node.id === edge.from);
        const to = nodes.find((node) => node.id === edge.to);
        if (!from || !to) return "";
        const x1 = from.x + 156;
        const y1 = from.y + 29;
        const x2 = to.x;
        const y2 = to.y + 29;
        const bend = Math.max(45, Math.abs(x2 - x1) / 2);
        return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
    }

    function renderEdges() {
        connectionLayer.setAttribute("viewBox", "0 0 1600 1000");
        connectionLayer.innerHTML = '<defs><marker id="workflowArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#6476bf" /></marker></defs>';
        edges.forEach((edge) => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("class", "workflow-edge");
            path.setAttribute("d", edgePath(edge));
            connectionLayer.append(path);
        });
    }

    function createActionButton(label, action, icon) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.nodeAction = action;
        button.setAttribute("aria-label", label);
        button.title = label;
        button.innerHTML = icon;
        return button;
    }

    function renderNodes() {
        nodeLayer.replaceChildren();
        nodes.forEach((node) => {
            const entry = entryByKey.get(node.key) || { label: node.label || "Elemento", shape: "task" };
            const element = document.createElement("article");
            element.className = "workflow-node";
            element.dataset.nodeId = node.id;
            element.dataset.shape = entry.shape;
            element.dataset.kind = node.key;
            element.style.left = `${node.x}px`;
            element.style.top = `${node.y}px`;
            if (node.id === selectedId) element.classList.add("is-selected");
            if (selectedIds.has(node.id)) element.classList.add("is-selected");
            if (node.id === connectingFrom) element.classList.add("is-connecting");
            if (node.tested) element.classList.add("is-tested");

            const icon = document.createElement("span");
            icon.className = "workflow-node-icon";
            icon.innerHTML = nodeIcon(node.key);
            const copy = document.createElement("span");
            copy.className = "workflow-node-copy";
            const title = document.createElement("strong");
            title.textContent = entry.label;
            const caption = document.createElement("small");
            caption.textContent = node.tested ? "Ligação testada" : "Elemento do workflow";
            copy.append(title, caption);
            const actions = document.createElement("span");
            actions.className = "workflow-node-actions";
            actions.append(
                createActionButton("Testar ligação do elemento", "test", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>'),
                createActionButton("Ligar a outro elemento", "connect", '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="12" r="2.5" /><path d="M8.5 12h7" /></svg>'),
                createActionButton("Remover elemento", "delete", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>')
            );
            element.append(icon, copy, actions);
            nodeLayer.append(element);
        });
        document.getElementById("canvasHint").hidden = nodes.length > 0;
        renderEdges();
    }

    function updateStatus(message) {
        status.textContent = message;
    }

    function addNode(key) {
        const entry = entryByKey.get(key);
        if (!entry || entry.shape === "tool") return;
        const index = nodes.length;
        const node = {
            id: `node-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            key,
            label: entry.label,
            x: 300 + (index % 4) * 235,
            y: 170 + Math.floor(index / 4) * 130,
            tested: false
        };
        nodes.push(node);
        selectedId = node.id;
        selectedIds = new Set([node.id]);
        renderNodes();
        updateStatus(`${entry.label} adicionado`);
    }

    function setTool(tool) {
        currentTool = tool;
        connectingFrom = null;
        document.querySelectorAll("[data-tool]").forEach((button) => {
            button.classList.toggle("is-active", button.dataset.tool === tool);
            button.setAttribute("aria-pressed", String(button.dataset.tool === tool));
        });
        canvasArea.classList.toggle("is-hand-tool", tool === "hand");
        canvasArea.classList.toggle("is-space-tool", tool === "space");
        canvasArea.classList.toggle("is-lasso-tool", tool === "lasso");
        const labels = { select: "Ferramenta de selecção", space: "Ferramenta de espaço", hand: "Ferramenta mão", lasso: "Ferramenta laço", connect: "Ferramenta de ligação global" };
        document.getElementById("activeToolLabel").textContent = labels[tool] || labels.select;
        renderNodes();
    }

    function connectNodes(fromId, toId) {
        if (fromId === toId) {
            showToast("Seleccione outro elemento para criar a ligação.");
            return;
        }
        if (edges.some((edge) => edge.from === fromId && edge.to === toId)) {
            showToast("Esta ligação já existe.");
            return;
        }
        edges.push({ from: fromId, to: toId });
        connectingFrom = null;
        renderNodes();
        updateStatus("Ligação criada");
        if (currentTool !== "connect") setTool("select");
        showToast("Ligação criada entre os elementos.");
    }

    function selectForConnection(nodeId) {
        if (!connectingFrom) {
            connectingFrom = nodeId;
            selectedId = nodeId;
            selectedIds = new Set([nodeId]);
            updateStatus("Seleccione o elemento de destino");
            renderNodes();
            return;
        }
        connectNodes(connectingFrom, nodeId);
    }

    function testNode(node) {
        const related = edges.some((edge) => edge.from === node.id || edge.to === node.id);
        if (!related) {
            showToast("Este elemento ainda não está ligado a outro elemento.");
            updateStatus("Elemento sem ligação");
            return;
        }
        node.tested = true;
        renderNodes();
        showToast("Ligação do elemento validada.");
        updateStatus("Ligação do elemento validada");
    }

    function buildValues() {
        const name = document.getElementById("workflowName").value.trim();
        if (!name) throw new Error("Indique um nome para o workflow.");
        if (nodes.length === 0) throw new Error("Adicione pelo menos um elemento à grelha.");
        const starts = nodes.find((node) => /^(start|message-start|timer-start|conditional-start|signal-start)$/.test(node.key));
        const trigger = starts && starts.key === "message-start" ? "user.invited"
            : starts && starts.key === "timer-start" ? "invoice.overdue"
                : "invoice.created";
        const actions = nodes.some((node) => /task|subprocess/.test(node.key)) ? ["follow_up"] : ["notification"];
        return {
            id: workflowId,
            name,
            description: `Diagrama visual com ${nodes.length} ${nodes.length === 1 ? "elemento" : "elementos"}.`,
            trigger,
            condition: { type: "all" },
            actions,
            enabled: false,
            diagram: { nodes, edges }
        };
    }

    async function saveWorkflow() {
        const saved = await engine.saveWorkflow(buildValues());
        workflowId = saved.id;
        window.history.replaceState(null, "", `workflow-builder.html?workflow=${encodeURIComponent(workflowId)}`);
        updateStatus("Workflow guardado");
        showToast("Workflow guardado.");
        return saved;
    }

    function exportFile(filename, content, type) {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.append(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
    }

    function exportJson() {
        const name = document.getElementById("workflowName").value.trim() || "workflow";
        exportFile(`${name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`, JSON.stringify({
            name,
            diagram: { nodes, edges }
        }, null, 2), "application/json");
    }

    function exportSvg() {
        const lines = edges.map((edge) => {
            const path = edgePath(edge);
            return `<path d="${path}" fill="none" stroke="#6476bf" stroke-width="2" marker-end="url(#arrow)"/>`;
        }).join("");
        const shapes = nodes.map((node) => {
            const sourceLabel = entryByKey.get(node.key)?.label || node.label;
            const label = (window.finoraTranslate ? window.finoraTranslate(sourceLabel) : sourceLabel)
                .replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
            const symbol = iconSvg(node.key).replace(/^[\s\S]*?>/, "").replace(/<\/svg>$/, "");
            return `<g><rect x="${node.x}" y="${node.y}" width="156" height="58" rx="8" fill="#fff" stroke="#d6dce8"/><svg x="${node.x + 8}" y="${node.y + 19}" width="20" height="20" viewBox="0 0 24 24" color="#5368bc">${symbol}</svg><text x="${node.x + 34}" y="${node.y + 33}" fill="#344158" font-family="Montserrat, sans-serif" font-size="10">${label}</text></g>`;
        }).join("");
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000"><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#6476bf"/></marker></defs><rect width="100%" height="100%" fill="#fbfcfe"/>${lines}${shapes}</svg>`;
        exportFile("workflow.svg", svg, "image/svg+xml");
    }

    function updateZoom() {
        scaler.style.width = `${1600 * zoom}px`;
        scaler.style.height = `${1000 * zoom}px`;
        stage.style.transform = `scale(${zoom})`;
        document.getElementById("zoomLevel").textContent = `${Math.round(zoom * 100)}%`;
    }

    function changeZoom(delta) {
        zoom = Math.max(0.5, Math.min(1.5, Math.round((zoom + delta) * 100) / 100));
        updateZoom();
    }

    function loadDiagram(diagram) {
        if (!diagram || !Array.isArray(diagram.nodes) || !Array.isArray(diagram.edges)) {
            throw new Error("O ficheiro não contém um diagrama de workflow válido.");
        }
        if (diagram.nodes.some((node) => !node || typeof node.id !== "string" || typeof node.key !== "string" || !Number.isFinite(node.x) || !Number.isFinite(node.y))) {
            throw new Error("O diagrama contém elementos inválidos.");
        }
        const nodeIds = new Set(diagram.nodes.map((node) => node.id));
        if (diagram.edges.some((edge) => !edge || !nodeIds.has(edge.from) || !nodeIds.has(edge.to))) {
            throw new Error("O diagrama contém ligações inválidas.");
        }
        nodes = diagram.nodes.map((node) => ({ ...node }));
        edges = diagram.edges.map((edge) => ({ ...edge }));
        selectedId = null;
        selectedIds.clear();
        renderNodes();
    }

    function loadExisting() {
        if (!editingId) return;
        const workflow = engine.getState().workflows.find((item) => item.id === editingId);
        if (!workflow) throw new Error("Não foi possível encontrar o workflow seleccionado.");
        workflowId = workflow.id;
        document.getElementById("workflowName").value = workflow.name;
        if (workflow.diagram) loadDiagram(workflow.diagram);
        updateStatus("A editar workflow guardado");
    }

    document.getElementById("workflowPalette").addEventListener("click", (event) => {
        const button = event.target.closest("[data-key]");
        if (!button) return;
        const key = button.dataset.key;
        const toolMap = { "space-tool": "space", "hand-tool": "hand", "lasso-tool": "lasso", "connect-tool": "connect" };
        if (toolMap[key]) setTool(toolMap[key]);
        else addNode(key);
    });

    document.querySelectorAll("[data-tool]").forEach((button) => {
        button.addEventListener("click", () => setTool(button.dataset.tool));
    });

    nodeLayer.addEventListener("click", (event) => {
        const element = event.target.closest("[data-node-id]");
        if (!element) return;
        const node = nodes.find((item) => item.id === element.dataset.nodeId);
        if (!node) return;
        const action = event.target.closest("[data-node-action]")?.dataset.nodeAction;
        if (action === "delete") {
            nodes = nodes.filter((item) => item.id !== node.id);
            edges = edges.filter((edge) => edge.from !== node.id && edge.to !== node.id);
            selectedId = null;
            selectedIds.delete(node.id);
            renderNodes();
            updateStatus("Elemento removido");
            return;
        }
        if (action === "test") {
            testNode(node);
            return;
        }
        if (action === "connect") {
            setTool("connect");
            selectForConnection(node.id);
            return;
        }
        selectedId = node.id;
        selectedIds = new Set([node.id]);
        if (currentTool === "connect") selectForConnection(node.id);
        else renderNodes();
    });

    nodeLayer.addEventListener("pointerdown", (event) => {
        const element = event.target.closest("[data-node-id]");
        if (!element || event.target.closest("button")) return;
        const node = nodes.find((item) => item.id === element.dataset.nodeId);
        if (!node) return;
        dragState = { node, element, startX: event.clientX, startY: event.clientY, x: node.x, y: node.y, moved: false };
        element.setPointerCapture(event.pointerId);
    });
    nodeLayer.addEventListener("pointermove", (event) => {
        if (!dragState) return;
        const dx = (event.clientX - dragState.startX) / zoom;
        const dy = (event.clientY - dragState.startY) / zoom;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragState.moved = true;
        if (!dragState.moved) return;
        dragState.node.x = Math.max(0, Math.min(1440, dragState.x + dx));
        dragState.node.y = Math.max(0, Math.min(940, dragState.y + dy));
        dragState.element.style.left = `${dragState.node.x}px`;
        dragState.element.style.top = `${dragState.node.y}px`;
        renderEdges();
    });
    nodeLayer.addEventListener("pointerup", () => {
        if (dragState?.moved) renderNodes();
        dragState = null;
    });
    nodeLayer.addEventListener("pointercancel", () => { dragState = null; });

    function pointOnStage(event) {
        const bounds = stage.getBoundingClientRect();
        return { x: (event.clientX - bounds.left) / zoom, y: (event.clientY - bounds.top) / zoom };
    }

    viewport.addEventListener("pointerdown", (event) => {
        if (event.target.closest(".workflow-node")) return;
        if (currentTool === "hand") {
            panState = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
            viewport.classList.add("is-panning");
            viewport.setPointerCapture(event.pointerId);
        } else if (currentTool === "space") {
            spaceState = { ...pointOnStage(event), nodes: nodes.map((node) => ({ ...node })), moved: false };
            viewport.setPointerCapture(event.pointerId);
        } else if (currentTool === "lasso") {
            const point = pointOnStage(event);
            const selection = document.createElement("div");
            selection.className = "workflow-selection-rectangle";
            selection.style.left = `${point.x}px`;
            selection.style.top = `${point.y}px`;
            stage.append(selection);
            lassoState = { ...point, selection, moved: false };
            viewport.setPointerCapture(event.pointerId);
        }
    });
    viewport.addEventListener("pointermove", (event) => {
        if (panState) {
            viewport.scrollLeft = panState.left - (event.clientX - panState.x);
            viewport.scrollTop = panState.top - (event.clientY - panState.y);
        } else if (spaceState) {
            const point = pointOnStage(event);
            const dx = point.x - spaceState.x;
            const dy = point.y - spaceState.y;
            if (Math.abs(dx) + Math.abs(dy) > 4) spaceState.moved = true;
            if (!spaceState.moved) return;
            const horizontal = Math.abs(dx) >= Math.abs(dy);
            nodes.forEach((node, index) => {
                const original = spaceState.nodes[index];
                node.x = original.x + (horizontal && original.x >= spaceState.x ? dx : 0);
                node.y = original.y + (!horizontal && original.y >= spaceState.y ? dy : 0);
            });
            renderNodes();
        } else if (lassoState) {
            const point = pointOnStage(event);
            const left = Math.min(lassoState.x, point.x);
            const top = Math.min(lassoState.y, point.y);
            const width = Math.abs(point.x - lassoState.x);
            const height = Math.abs(point.y - lassoState.y);
            lassoState.selection.style.left = `${left}px`;
            lassoState.selection.style.top = `${top}px`;
            lassoState.selection.style.width = `${width}px`;
            lassoState.selection.style.height = `${height}px`;
            if (width + height > 4) lassoState.moved = true;
        }
    });
    const stopPan = () => {
        if (spaceState) {
            if (spaceState.moved) {
                nodes.forEach((node) => {
                    node.x = Math.max(0, Math.min(1440, node.x));
                    node.y = Math.max(0, Math.min(940, node.y));
                });
                updateStatus("Espaço do diagrama ajustado");
                suppressCanvasClick = true;
            }
            spaceState = null;
            renderNodes();
        }
        if (lassoState) {
            const selectionBounds = lassoState.selection.getBoundingClientRect();
            selectedIds = new Set(nodes.filter((node) => {
                const element = nodeLayer.querySelector(`[data-node-id="${CSS.escape(node.id)}"]`);
                if (!element) return false;
                const bounds = element.getBoundingClientRect();
                return bounds.right >= selectionBounds.left && bounds.left <= selectionBounds.right &&
                    bounds.bottom >= selectionBounds.top && bounds.top <= selectionBounds.bottom;
            }).map((node) => node.id));
            selectedId = selectedIds.values().next().value || null;
            lassoState.selection.remove();
            suppressCanvasClick = true;
            renderNodes();
            updateStatus(`${selectedIds.size} elemento(s) seleccionado(s)`);
            lassoState = null;
        }
        if (panState) suppressCanvasClick = true;
        panState = null;
        viewport.classList.remove("is-panning");
    };
    viewport.addEventListener("pointerup", stopPan);
    viewport.addEventListener("pointercancel", stopPan);
    viewport.addEventListener("click", (event) => {
        if (suppressCanvasClick) {
            suppressCanvasClick = false;
            return;
        }
        if (currentTool === "select" && (event.target === viewport || event.target === stage)) {
            selectedId = null;
            selectedIds.clear();
            renderNodes();
        }
    });

    document.getElementById("saveWorkflowButton").addEventListener("click", async () => {
        try {
            await saveWorkflow();
        } catch (error) {
            showToast(error.message);
        }
    });
    document.getElementById("testWorkflowButton").addEventListener("click", async () => {
        try {
            const saved = await saveWorkflow();
            const result = await engine.runTest(saved.id);
            const connected = nodes.filter((node) => edges.some((edge) => edge.from === node.id || edge.to === node.id)).length;
            updateStatus("Teste do workflow concluído");
            showToast(`Workflow testado: ${result}${connected < nodes.length ? " Alguns elementos não têm ligação." : ""}`);
        } catch (error) {
            showToast(error.message);
        }
    });
    document.getElementById("cancelWorkflowButton").addEventListener("click", () => { window.location.href = "workflow.html"; });
    document.getElementById("zoomInButton").addEventListener("click", () => changeZoom(0.1));
    document.getElementById("zoomOutButton").addEventListener("click", () => changeZoom(-0.1));
    document.getElementById("resetViewButton").addEventListener("click", () => {
        zoom = 1;
        updateZoom();
        viewport.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    });
    document.getElementById("quickAddButton").addEventListener("click", () => addNode("task"));
    document.getElementById("downloadDiagramButton").addEventListener("click", exportJson);
    document.getElementById("downloadImageButton").addEventListener("click", exportSvg);
    document.getElementById("openDiagramButton").addEventListener("click", () => document.getElementById("openDiagramInput").click());
    document.getElementById("openDiagramInput").addEventListener("change", async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        try {
            const imported = JSON.parse(await file.text());
            loadDiagram(imported.diagram || imported);
            if (typeof imported.name === "string") document.getElementById("workflowName").value = imported.name;
            workflowId = null;
            updateStatus("Diagrama aberto");
            showToast("Diagrama aberto. Guarde para o adicionar aos workflows.");
        } catch (error) {
            showToast(error instanceof SyntaxError ? "O ficheiro JSON não é válido." : error.message);
        } finally {
            event.target.value = "";
        }
    });

    const shortcutsDialog = document.getElementById("shortcutsDialog");
    document.getElementById("shortcutsButton").addEventListener("click", () => shortcutsDialog.showModal());
    document.getElementById("closeShortcutsButton").addEventListener("click", () => shortcutsDialog.close());
    shortcutsDialog.addEventListener("click", (event) => {
        if (event.target === shortcutsDialog) shortcutsDialog.close();
    });

    document.addEventListener("keydown", (event) => {
        const target = event.target;
        const isTyping = target instanceof HTMLElement && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName));
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
            event.preventDefault();
            document.getElementById("saveWorkflowButton").click();
            return;
        }
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
            event.preventDefault();
            document.getElementById("testWorkflowButton").click();
            return;
        }
        if (isTyping) return;
        if (event.key === "Escape") setTool("select");
        else if (event.key.toLowerCase() === "h") setTool("hand");
        else if (event.key.toLowerCase() === "c") setTool("connect");
        else if (event.key.toLowerCase() === "s") setTool("space");
        else if (event.key === "+" || event.key === "=") changeZoom(0.1);
        else if (event.key === "-") changeZoom(-0.1);
        else if ((event.key === "Delete" || event.key === "Backspace") && (selectedIds.size || selectedId)) {
            const ids = selectedIds.size ? selectedIds : new Set([selectedId]);
            nodes = nodes.filter((node) => !ids.has(node.id));
            edges = edges.filter((edge) => !ids.has(edge.from) && !ids.has(edge.to));
            selectedId = null;
            selectedIds.clear();
            renderNodes();
        }
    });

    makePalette();
    updateZoom();
    try {
        loadExisting();
    } catch (error) {
        showToast(error.message);
    }
})();
