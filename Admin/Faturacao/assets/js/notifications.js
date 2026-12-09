const notificationCards = [...document.querySelectorAll("[data-notification]")];
const notificationFilters = [...document.querySelectorAll("[data-filter]")];
const notificationEmpty = document.getElementById("notificationEmpty");
let activeFilter = "all";

function translate(value) {
    return window.finoraTranslate?.(value) || value;
}

function renderNotifications() {
    let visibleCount = 0;

    notificationCards.forEach((card) => {
        const isRead = card.dataset.read === "true";
        const matchesFilter = activeFilter === "all"
            || (activeFilter === "read" ? isRead : !isRead);
        card.hidden = !matchesFilter;
        if (matchesFilter) visibleCount += 1;
    });

    notificationEmpty.hidden = visibleCount > 0;
}

function markNotificationRead(card) {
    card.dataset.read = "true";
    card.classList.remove("is-unread");
    card.querySelector(".notification-card-status").textContent = translate("Lida");
}

function updateNotificationLanguage() {
    notificationCards.forEach((card) => {
        const status = card.dataset.read === "true" ? "Lida" : "Não lida";
        card.querySelector(".notification-card-status").textContent = translate(status);
    });
}

notificationFilters.forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        notificationFilters.forEach((filter) => {
            const isActive = filter === button;
            filter.classList.toggle("is-active", isActive);
            filter.setAttribute("aria-pressed", String(isActive));
        });
        renderNotifications();
    });
});

document.getElementById("markAllNotificationsRead").addEventListener("click", () => {
    notificationCards.forEach(markNotificationRead);
    renderNotifications();
});

document.addEventListener("finora:languagechange", updateNotificationLanguage);
renderNotifications();
