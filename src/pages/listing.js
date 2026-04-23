import { categories, providers } from "../data.js";
import { serviceCard, skeletonCards } from "../components/cards.js";
import { breadcrumbs } from "../components/layout.js";
import { emptyState } from "../utils.js";

const getCategory = (categoryId) => categories.find((cat) => cat.id === categoryId) || categories[0];

export const ListingPage = (state) => {
  const category = getCategory(state.params.categoryId);
  const query = (state.query.search || "").toLowerCase();
  const minRating = Number(state.query.rating || 0);
  const maxPrice = Number(state.query.price || 2000);
  const availability = state.query.availability || "All";
  const filtered = providers.filter((provider) => {
    const matchesCategory = provider.category === category.id;
    const matchesQuery = `${provider.provider} ${provider.title}`.toLowerCase().includes(query);
    const matchesRating = provider.rating >= minRating;
    const matchesPrice = provider.price <= maxPrice;
    const matchesAvailability = availability === "All" || provider.availability === availability;
    return matchesCategory && matchesQuery && matchesRating && matchesPrice && matchesAvailability;
  });

  return `
    ${breadcrumbs([
      { label: "Home", path: "/home" },
      { label: "Categories", path: "/categories" },
      { label: category.name },
    ])}
    <section class="page-hero compact">
      <span class="eyebrow">${category.name}</span>
      <h1>Compare verified ${category.name.toLowerCase()} providers.</h1>
      <p>${category.description}</p>
    </section>
    <section class="listing-layout">
      <aside class="filters glass-card">
        <h3>Filters</h3>
        <label>Search
          <input data-filter="search" type="search" placeholder="Provider or service" value="${state.query.search || ""}" />
        </label>
        <label>Max price
          <input data-filter="price" type="range" min="300" max="2000" step="50" value="${maxPrice}" />
          <span class="range-label">Up to ₹${maxPrice}</span>
        </label>
        <label>Minimum rating
          <select data-filter="rating">
            ${[0, 4.5, 4.7, 4.8, 4.9].map((rating) => `<option value="${rating}" ${minRating === rating ? "selected" : ""}>${rating ? `${rating}+` : "Any rating"}</option>`).join("")}
          </select>
        </label>
        <label>Availability
          <select data-filter="availability">
            ${["All", "Today", "Tomorrow", "This week"].map((item) => `<option ${availability === item ? "selected" : ""}>${item}</option>`).join("")}
          </select>
        </label>
      </aside>
      <div class="listing-results">
        <div class="results-top">
          <h2>${filtered.length} providers available</h2>
          <span>Sorted by relevance and SLA</span>
        </div>
        <div id="listing-loading">${skeletonCards(2)}</div>
        <div id="listing-grid" class="grid two hidden">
          ${filtered.length ? filtered.map(serviceCard).join("") : emptyState("No providers found", "Try a wider price range or remove one filter.")}
        </div>
      </div>
    </section>
  `;
};

export const wireListing = (state) => {
  setTimeout(() => {
    document.getElementById("listing-loading")?.classList.add("hidden");
    document.getElementById("listing-grid")?.classList.remove("hidden");
  }, 450);

  document.querySelectorAll("[data-filter]").forEach((input) => {
    input.addEventListener("input", () => {
      const params = new URLSearchParams(state.query);
      document.querySelectorAll("[data-filter]").forEach((field) => params.set(field.dataset.filter, field.value));
      window.location.hash = `/categories/${state.params.categoryId}/services?${params.toString()}`;
    });
  });
};
