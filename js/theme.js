
/* =========================================
   ALTERNÂNCIA DE TEMA - DEVLAB
========================================= */

(() => {
    const themeButton = document.querySelector("#theme-toggle");
    const themeIcon = themeButton?.querySelector(".theme-icon");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    if (!themeButton || !themeIcon) {
        return;
    }

    const themes = {
        dark: {
            icon: "☀",
            label: "Ativar tema claro",
            color: "#0b0d12"
        },

        light: {
            icon: "☾",
            label: "Ativar tema escuro",
            color: "#f7f7fb"
        }
    };

    function applyTheme(theme) {
        const selectedTheme = themes[theme] ? theme : "dark";
        const settings = themes[selectedTheme];

        document.documentElement.dataset.theme = selectedTheme;

        themeIcon.textContent = settings.icon;
        themeButton.setAttribute("aria-label", settings.label);
        themeButton.setAttribute("title", settings.label);

        if (themeColor) {
            themeColor.setAttribute("content", settings.color);
        }
    }

    themeButton.addEventListener("click", () => {
        const currentTheme = document.documentElement.dataset.theme;
        const nextTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(nextTheme);
    });

    applyTheme(document.documentElement.dataset.theme || "dark");
})();
