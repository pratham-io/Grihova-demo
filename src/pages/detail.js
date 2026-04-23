import { providers, reviewSamples } from "../data.js";
import { breadcrumbs } from "../components/layout.js";
import { icon, money } from "../utils.js";

export const DetailPage = (state) => {
  const provider = providers.find((item) => item.id === state.params.providerId) || providers[0];
  return `
    ${breadcrumbs([
      { label: "Home", path: "/home" },
      { label: "Categories", path: "/categories" },
      { label: provider.provider },
    ])}
    <section class="detail-grid">
      <div class="glass-card profile-card">
        <img src="${provider.image}" alt="${provider.provider}" />
        <div class="profile-meta">
          <span class="availability">${provider.availability}</span>
          <h1>${provider.provider}</h1>
          <p>${provider.tagline}</p>
          <div class="metric-row">
            <span>${icon("star")} ${provider.rating} rating</span>
            <span>${provider.reviews} reviews</span>
            <span>${provider.experience} experience</span>
          </div>
        </div>
      </div>
      <aside class="glass-card booking-card">
        <span class="eyebrow">Starting price</span>
        <strong>${money(provider.price)}</strong>
        <p>Includes inspection, diagnosis, and transparent final estimate.</p>
        <button class="btn primary wide" data-route="/book/${provider.id}">Book now ${icon("arrow")}</button>
      </aside>
    </section>
    <section class="section split">
      <div>
        <span class="eyebrow">Expertise</span>
        <h2>Skilled for real-world jobs.</h2>
        <div class="skill-cloud">${provider.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>
      </div>
      <div class="glass-card">
        <h3>What customers say</h3>
        <div class="review-list">
          ${reviewSamples.map((review) => `
            <article>
              <b>${review.name}</b>
              <span>${"★".repeat(review.rating)}</span>
              <p>${review.text}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
};
