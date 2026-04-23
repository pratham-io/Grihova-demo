import { providers } from "../data.js";
import { breadcrumbs } from "../components/layout.js";
import { icon } from "../utils.js";

export const TrackingPage = (state) => {
  const provider = providers.find((item) => item.id === state.params.providerId) || providers[0];
  return `
    ${breadcrumbs([{ label: "Home", path: "/home" }, { label: "Tracking" }])}
    <section class="tracking-layout">
      <div class="glass-card map-card">
        <div class="map-grid"></div>
        <div class="route-path"></div>
        <span class="map-pin home-pin">Home</span>
        <span class="provider-dot">${icon("map")}</span>
      </div>
      <aside class="glass-card tracking-panel">
        <span class="eyebrow">Live tracking</span>
        <h1>${provider.provider}</h1>
        <div class="eta">18 min</div>
        <p>ETA adjusts as the provider moves toward your location.</p>
        <div class="timeline">
          <span class="done">Booking confirmed</span>
          <span class="done">Payment received</span>
          <span class="active">On the way</span>
          <span>Arriving</span>
          <span>Started</span>
        </div>
        <button class="btn primary wide" data-route="/reviews/${provider.id}">Complete & review</button>
      </aside>
    </section>
  `;
};
