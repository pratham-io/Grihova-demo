import { providers, reviewSamples } from "../data.js";
import { breadcrumbs } from "../components/layout.js";
import { icon, showToast } from "../utils.js";

export const ReviewsPage = (state) => {
  const provider = providers.find((item) => item.id === state.params.providerId) || providers[0];
  return `
    ${breadcrumbs([{ label: "Home", path: "/home" }, { label: "Track", path: `/tracking/${provider.id}` }, { label: "Review" }])}
    <section class="reviews-layout">
      <div class="glass-card form-card">
        <span class="eyebrow">Review service</span>
        <h1>How was ${provider.provider}?</h1>
        <div class="stars" data-rating="0">
          ${[1, 2, 3, 4, 5].map((i) => `<button data-star="${i}" aria-label="${i} star">${icon("star")}</button>`).join("")}
        </div>
        <textarea id="review-text" placeholder="Share details about punctuality, quality, and pricing."></textarea>
        <div class="button-row">
          <button id="submit-review" class="btn primary">Submit review</button>
          <button id="open-dispute" class="btn ghost">Report issue</button>
        </div>
      </div>
      <div class="glass-card">
        <h2>Recent reviews</h2>
        <div id="reviews-list" class="review-list">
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
    <div id="dispute-modal" class="modal-backdrop hidden">
      <div class="modal glass-card">
        <h2>Report an issue</h2>
        <label>Issue type
          <select>
            <option>Provider did not arrive</option>
            <option>Overcharged</option>
            <option>Quality concern</option>
            <option>Safety concern</option>
          </select>
        </label>
        <label>Details
          <textarea id="dispute-text" placeholder="Tell support what happened."></textarea>
        </label>
        <button id="submit-dispute" class="btn primary wide">Submit dispute</button>
      </div>
    </div>
  `;
};

export const wireReviews = () => {
  const stars = document.querySelector(".stars");
  stars?.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const rating = Number(button.dataset.star);
      stars.dataset.rating = String(rating);
      stars.querySelectorAll("button").forEach((star) => star.classList.toggle("active", Number(star.dataset.star) <= rating));
    });
  });

  document.getElementById("submit-review")?.addEventListener("click", () => {
    const rating = Number(stars?.dataset.rating || 0);
    const text = document.getElementById("review-text")?.value.trim();
    if (!rating || !text) {
      showToast("Add a star rating and review text.", "error");
      return;
    }
    document.getElementById("reviews-list")?.insertAdjacentHTML("afterbegin", `<article><b>You</b><span>${"★".repeat(rating)}</span><p>${text}</p></article>`);
    showToast("Review submitted.");
  });

  document.getElementById("open-dispute")?.addEventListener("click", () => document.getElementById("dispute-modal")?.classList.remove("hidden"));
  document.getElementById("submit-dispute")?.addEventListener("click", () => {
    document.getElementById("dispute-modal")?.classList.add("hidden");
    showToast("Dispute opened. Support will review it.", "error");
  });
};
