import { categories } from "../data.js";
import { getHashParts, icon, navigateTo } from "../utils.js";

export const navLinks = [
  { label: "Home", path: "/home" },
  { label: "Categories", path: "/categories" },
  { label: "Track", path: "/tracking" },
  { label: "Provider", path: "/onboarding" },
  { label: "Admin", path: "/admin" },
];

export const appShell = (content) => `
  <div class="app-bg">
    <div class="noise"></div>
    <header class="topbar">
      <button class="brand" data-route="/home" aria-label="Unified Service Marketplace home">
        <span class="brand-mark">${icon("shield")}</span>
        <span><b>Unified</b><small>Service Marketplace</small></span>
      </button>
      <nav class="nav-links">
        ${navLinks.map((item) => `<button data-route="${item.path}">${item.label}</button>`).join("")}
      </nav>
      <button class="icon-button mobile-menu" aria-label="Open menu">${icon("menu")}</button>
    </header>
    <main class="page-shell">${content}</main>
    <footer class="footer">
      <span>Unified Service Marketplace</span>
      <span>Verified providers · Secure payments · Live tracking</span>
    </footer>
  </div>
`;

export const breadcrumbs = (items) => `
  <div class="breadcrumbs">
    ${items.map((item, index) => item.path
      ? `<button data-route="${item.path}">${item.label}</button>${index < items.length - 1 ? "<span>/</span>" : ""}`
      : `<b>${item.label}</b>`).join("")}
  </div>
`;

export const heroActions = () => `
  <div class="hero-actions">
    <button class="btn primary" data-route="/categories">Explore services ${icon("arrow")}</button>
    <button class="btn ghost" data-route="/onboarding">Become a provider</button>
  </div>
`;

export const categoryRail = () => `
  <div class="category-rail">
    ${categories.map((cat) => `
      <button class="category-pill" data-route="/categories/${cat.id}/services">
        <span>${icon(cat.icon)}</span>${cat.name}
      </button>
    `).join("")}
  </div>
`;

export const wireGlobalEvents = () => {
  document.querySelectorAll("[data-route]").forEach((element) => {
    element.addEventListener("click", () => navigateTo(element.dataset.route));
  });

  const active = `/${getHashParts().join("/")}`;
  document.querySelectorAll(".nav-links button").forEach((button) => {
    button.classList.toggle("active", button.dataset.route === active || active.startsWith(`${button.dataset.route}/`));
  });
};
