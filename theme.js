// Light/dark toggle: follows the system until the visitor picks one, then remembers the pick.
(function () {
    var saved = localStorage.getItem("theme");
    var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;

    function apply() {
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        // <picture> sources choose by the system theme; point them at the chosen one instead
        document.querySelectorAll("source[data-dark]").forEach(function (s) {
            s.media = dark ? "all" : "not all";
        });
    }

    apply(); // runs in <head>, before the first paint, so the page never flashes the wrong theme

    document.addEventListener("DOMContentLoaded", function () {
        var button = document.createElement("button");
        button.id = "theme-toggle";
        button.type = "button";
        button.textContent = dark ? "light mode" : "dark mode";
        button.onclick = function () {
            dark = !dark;
            localStorage.setItem("theme", dark ? "dark" : "light");
            button.textContent = dark ? "light mode" : "dark mode";
            apply();
        };
        document.body.prepend(button);
        apply();
    });
})();
