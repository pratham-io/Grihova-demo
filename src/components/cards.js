import { icon, money } from "../utils.js";

export const categoryCard = (category) => `
  <article class="glass-card category-card scroll-reveal" data-route="/categories/${category.id}/services">
    <div class="card-icon">${icon(category.icon)}</div>
    <h3>${category.name}</h3>
    <p>${category.description}</p>
    <div class="mini-list">${category.services.map((item) => `<span>${item}</span>`).join("")}</div>
  </article>
`;

export const serviceCard = (provider) => `
  <article class="glass-card service-card scroll-reveal">
    <img src="${provider.image}" alt="${provider.provider}" loading="lazy" />
    <div class="service-card-body">
      <div>
        <span class="eyebrow">${provider.title}</span>
        <h3>${provider.provider}</h3>
      </div>
      <p>${provider.tagline}</p>
      <div class="metric-row">
        <span>${icon("star")} ${provider.rating} (${provider.reviews})</span>
        <span>${money(provider.price)} onward</span>
        <span>${provider.distance} km</span>
      </div>
      <div class="service-footer">
        <span class="availability">${provider.availability}</span>
        <button class="btn small" data-route="/services/${provider.id}">View details</button>
      </div>
    </div>
  </article>
`;

export const statCard = (label, value, trend) => `
  <article class="glass-card stat-card">
    <span>${label}</span>
    <strong>${value}</strong>
    <small>${trend}</small>
  </article>
`;

export const skeletonCards = (count = 3) => `
  <div class="grid three">
    ${Array.from({ length: count }).map(() => `
      <div class="glass-card skeleton-card">
        <span></span><span></span><span></span>
      </div>
    `).join("")}
  </div>
`;
