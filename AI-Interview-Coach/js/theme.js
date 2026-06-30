(function () {
  const stored = localStorage.getItem("aic-theme");
  const initial = stored || "dark";
  document.documentElement.setAttribute("data-theme", initial);

  window.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.textContent = initial === "light" ? "🌙" : "☀️";
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("aic-theme", next);
      btn.textContent = next === "light" ? "🌙" : "☀️";
    });
  });
})();
