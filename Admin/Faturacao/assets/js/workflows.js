(() => {
    const engine = window.FinoraWorkflowEngine;
    const workflowList = document.getElementById("workflowList");
    const deleteDialog = document.getElementById("workflowDeleteDialog");
    const pageToast = document.getElementById("pageToast");
    let deletingId = null;
    let toastTimer;

    const triggerLabels = {
        "invoice.created": "Factura criada",
        "invoice.overdue": "Factura vencida",
        "invoice.paid": "Factura paga",
        "user.invited": "Utilizador convidado"
    };
    const actionLabels = {
        notification: "Criar notificação no aplicativo",
        follow_up: "Criar tarefa de acompanhamento"
    };

    function showToast(message) {
        pageToast.textContent = message;
        pageToast.classList.add("is-visible");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => pageToast.classList.remove("is-visible"), 3200);
    }

    function formatDate(value) {
        return new Intl.DateTimeFormat(document.documentElement.lang || "pt-AO", {
            dateStyle: "short",
            timeStyle: "short"
        }).format(new Date(value));
    }

    function createButton(label, action, className) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = className || "button button-secondary";
        button.dataset.action = action;
        button.dataset.requiresPermission = "workflows.manage";
        button.textContent = label;
        return button;
    }

    function conditionDescription(condition) {
        if (!condition || condition.type === "all") return "Sem condição adicional";
        if (condition.type === "amount_min") return `Valor igual ou superior a ${condition.value} Kz`;
        if (condition.type === "status_is") return `Estado: ${condition.value}`;
        if (condition.type === "role_is") return `Função: ${condition.value}`;
        return "Condição personalizada";
    }

    function renderWorkflowCard(workflow, state) {
        const card = document.createElement("article");
        card.className = "workflow-card";
        card.dataset.workflowId = workflow.id;

        const header = document.createElement("div");
        header.className = "workflow-card-header";
        const titleGroup = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = workflow.name;
        const status = document.createElement("span");
        status.className = `workflow-state ${workflow.enabled ? "is-enabled" : ""}`;
        status.textContent = workflow.enabled ? "Activo" : "Inactivo";
        titleGroup.append(title, status);
        header.append(titleGroup);

        const description = document.createElement("p");
        description.className = "workflow-card-description";
        description.textContent = workflow.description || "Sem descrição.";

        const details = document.createElement("div");
        details.className = "workflow-card-details";
        [
            ["Quando", triggerLabels[workflow.trigger] || workflow.trigger],
            ["Se", conditionDescription(workflow.condition)],
            ["Então", (workflow.actions || []).map((action) => actionLabels[action] || action).join(" e ")]
        ].forEach(function ([label, value]) {
            const detail = document.createElement("p");
            const detailLabel = document.createElement("strong");
            detailLabel.textContent = `${label}: `;
            detail.append(detailLabel, document.createTextNode(value));
            details.append(detail);
        });

        const runs = state.runs.filter((run) => run.workflowId === workflow.id).length;
        const footer = document.createElement("div");
        footer.className = "workflow-card-footer";
        const runCount = document.createElement("small");
        runCount.textContent = `${runs} ${runs === 1 ? "execução" : "execuções"}`;
        const actions = document.createElement("div");
        actions.className = "workflow-card-actions";
        actions.append(
            createButton("Testar", "test"),
            createButton(workflow.enabled ? "Pausar" : "Activar", "toggle"),
            createButton("Editar", "edit"),
            createButton("Eliminar", "delete", "button button-danger")
        );
        footer.append(runCount, actions);
        card.append(header, description, details, footer);
        return card;
    }

    function renderTasks(state) {
        const taskList = document.getElementById("workflowTasks");
        taskList.replaceChildren();
        const tasks = state.tasks.slice(0, 8);

        if (tasks.length === 0) {
            const empty = document.createElement("p");
            empty.className = "workflow-empty-note";
            empty.textContent = "As tarefas criadas pelos workflows aparecerão aqui.";
            taskList.append(empty);
            return;
        }

        tasks.forEach(function (task) {
            const item = document.createElement("div");
            item.className = `workflow-task ${task.completedAt ? "is-complete" : ""}`;
            const copy = document.createElement("div");
            const title = document.createElement("strong");
            title.textContent = task.title;
            const detail = document.createElement("small");
            detail.textContent = `${task.workflowName} · ${formatDate(task.createdAt)}${task.isTest ? " · Teste" : ""}`;
            copy.append(title, detail);
            item.append(copy);
            if (!task.completedAt) item.append(createButton("Concluir", "complete-task", "button button-secondary"));
            else {
                const done = document.createElement("small");
                done.textContent = "Concluída";
                item.append(done);
            }
            item.dataset.taskId = task.id;
            taskList.append(item);
        });
    }

    function renderHistory(state) {
        const history = document.getElementById("workflowHistory");
        history.replaceChildren();
        const runs = state.runs.slice(0, 8);
        if (runs.length === 0) {
            const empty = document.createElement("p");
            empty.className = "workflow-empty-note";
            empty.textContent = "Ainda não existem execuções. Teste um workflow para começar.";
            history.append(empty);
            return;
        }

        runs.forEach(function (run) {
            const item = document.createElement("div");
            item.className = "workflow-history-item";
            const title = document.createElement("strong");
            title.textContent = run.workflowName;
            const detail = document.createElement("small");
            detail.textContent = `${triggerLabels[run.trigger] || run.trigger} · ${formatDate(run.occurredAt)}`;
            const result = document.createElement("p");
            result.textContent = `${run.isTest ? "Teste: " : ""}${run.result}`;
            item.append(title, detail, result);
            history.append(item);
        });
    }

    function render() {
        let state;
        try {
            state = engine.getState();
        } catch (error) {
            showToast(error.message);
            return;
        }

        const enabledCount = state.workflows.filter((workflow) => workflow.enabled).length;
        const openTasks = state.tasks.filter((task) => !task.completedAt).length;
        document.getElementById("workflowTotal").textContent = String(state.workflows.length);
        document.getElementById("workflowActive").textContent = String(enabledCount);
        document.getElementById("workflowRuns").textContent = String(state.runs.length);
        document.getElementById("workflowOpenTasks").textContent = String(openTasks);

        workflowList.replaceChildren();
        document.getElementById("workflowEmptyState").hidden = state.workflows.length > 0;
        state.workflows.forEach((workflow) => workflowList.append(renderWorkflowCard(workflow, state)));
        renderTasks(state);
        renderHistory(state);
    }

    function openWorkflowBuilder(workflowId) {
        const query = workflowId ? `?workflow=${encodeURIComponent(workflowId)}` : "";
        window.location.href = `workflow-builder.html${query}`;
    }

    function getWorkflow(id) {
        return engine.getState().workflows.find((workflow) => workflow.id === id);
    }

    async function handleWorkflowAction(action, id) {
        const workflow = getWorkflow(id);
        if (!workflow) {
            showToast("Não foi possível encontrar este workflow.");
            return;
        }

        try {
            if (action === "edit") {
                openWorkflowBuilder(workflow.id);
            } else if (action === "toggle") {
                const updated = await engine.toggleWorkflow(id);
                showToast(updated.enabled ? "Workflow activado." : "Workflow pausado.");
                render();
            } else if (action === "test") {
                const result = await engine.runTest(id);
                showToast(`Teste concluído: ${result}.`);
                render();
            } else if (action === "delete") {
                deletingId = id;
                document.getElementById("workflowDeleteDescription").textContent =
                    `O workflow "${workflow.name}" será removido. O histórico de execuções será mantido.`;
                deleteDialog.showModal();
            }
        } catch (error) {
            showToast(error.message);
        }
    }

    document.getElementById("createWorkflowButton").addEventListener("click", () => openWorkflowBuilder());
    document.getElementById("createFirstWorkflow").addEventListener("click", () => openWorkflowBuilder());

    workflowList.addEventListener("click", async function (event) {
        const button = event.target.closest("[data-action]");
        const card = event.target.closest("[data-workflow-id]");
        if (button && card) await handleWorkflowAction(button.dataset.action, card.dataset.workflowId);
    });

    document.getElementById("workflowTasks").addEventListener("click", async function (event) {
        const button = event.target.closest('[data-action="complete-task"]');
        const task = button?.closest("[data-task-id]");
        if (!task) return;
        try {
            await engine.completeTask(task.dataset.taskId);
            render();
        } catch (error) {
            showToast(error.message);
        }
    });

    document.getElementById("cancelWorkflowDelete").addEventListener("click", () => deleteDialog.close());
    document.getElementById("confirmWorkflowDelete").addEventListener("click", async function () {
        if (!deletingId) return;
        try {
            await engine.deleteWorkflow(deletingId);
            deletingId = null;
            deleteDialog.close();
            showToast("Workflow eliminado.");
            render();
        } catch (error) {
            showToast(error.message);
        }
    });

    deleteDialog.addEventListener("click", (event) => {
        if (event.target === deleteDialog) deleteDialog.close();
    });
    window.addEventListener("finora:workflow-run", render);

    render();
})();
