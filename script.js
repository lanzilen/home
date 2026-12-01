document.addEventListener("DOMContentLoaded", () => {
    const c = window.LANZILEN_CONFIG || {};

    document.querySelectorAll("[data-link]").forEach((a) => {
        const k = a.dataset.link;

        if (c[k]) {
            a.href = c[k];
        }

        if (["store", "catalog", "whatsapp"].includes(k)) {
            a.target = "_blank";
            a.rel = "noopener";
        }
    });

    document.querySelectorAll('[data-link="instagram"]').forEach((a) => {
        if (c.instagram) {
            a.href = c.instagram;
        }

        a.target = "_blank";
        a.rel = "noopener";
    });

    const y = document.getElementById("year");

    if (y) {
        y.textContent = new Date().getFullYear();
    }
});
