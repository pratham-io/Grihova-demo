import { categories } from "../data.js";
import { categoryCard } from "../components/cards.js";
import { breadcrumbs } from "../components/layout.js";

export const CategoriesPage = () => `
  ${breadcrumbs([{ label: "Home", path: "/home" }, { label: "Categories" }])}
  <section class="page-hero compact">
    <span class="eyebrow">Choose a category</span>
    <h1>Find trusted professionals by service type.</h1>
    <p>Each category leads into provider listings with search, filters, availability, distance, and ratings.</p>
  </section>
  <section class="section">
    <div class="grid three">${categories.map(categoryCard).join("")}</div>
  </section>
`;
