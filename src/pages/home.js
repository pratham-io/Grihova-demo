import { categories, providers } from "../data.js";
import { categoryCard, serviceCard, statCard } from "../components/cards.js";
import { categoryRail, heroActions } from "../components/layout.js";
import { icon } from "../utils.js";

export const HomePage = () => `
  <section class="hero">
    <div class="hero-copy">
      <span class="eyebrow">Verified services in one connected flow</span>
      <h1>Book, pay, track, and resolve services from one premium marketplace.</h1>
      <p>Navigate from category discovery to provider profiles, secure checkout, live tracking, reviews, disputes, onboarding, and admin operations.</p>
      ${heroActions()}
      ${categoryRail()}
    </div>
    <div class="hero-panel glass-card">
      <div class="orbit orbit-one"></div>
      <div class="orbit orbit-two"></div>
      <div class="live-card">
        <span>Live booking</span>
        <strong>Aqua Pro Care</strong>
        <p>Provider assigned · ETA 18 min</p>
      </div>
      <div class="map-preview">
        <span class="route-line"></span>
        <span class="pin pin-a"></span>
        <span class="pin pin-b"></span>
      </div>
      <div class="status-stack">
        <span>${icon("check")} Verified provider</span>
        <span>${icon("card")} Secure payment</span>
        <span>${icon("map")} Live tracking</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-heading">
      <span class="eyebrow">Marketplace categories</span>
      <h2>Start with what you need.</h2>
      <button class="btn ghost" data-route="/categories">View all</button>
    </div>
    <div class="grid three">${categories.slice(0, 6).map(categoryCard).join("")}</div>
  </section>

  <section class="section split">
    <div>
      <span class="eyebrow">Real product depth</span>
      <h2>Every step is wired like a marketplace, not a static landing page.</h2>
      <p class="muted">The app includes filters, summaries, modals, processing states, tracking animation, review/dispute flows, provider onboarding, and admin operations.</p>
    </div>
    <div class="grid two stats-grid">
      ${statCard("Bookings today", "1,248", "+18% vs yesterday")}
      ${statCard("Provider SLA", "96.4%", "8 min avg response")}
      ${statCard("Disputes resolved", "91%", "within 24 hours")}
      ${statCard("Cities covered", "42", "multi-category supply")}
    </div>
  </section>

  <section class="section">
    <div class="section-heading">
      <span class="eyebrow">Top rated providers</span>
      <h2>Popular near you.</h2>
    </div>
    <div class="grid three">${providers.slice(0, 3).map(serviceCard).join("")}</div>
  </section>
`;
