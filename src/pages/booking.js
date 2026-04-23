import { providers } from "../data.js";
import { breadcrumbs } from "../components/layout.js";
import { icon, money, showToast } from "../utils.js";

export const BookingPage = (state) => {
  const provider = providers.find((item) => item.id === state.params.providerId) || providers[0];
  return `
    ${breadcrumbs([{ label: "Home", path: "/home" }, { label: provider.provider, path: `/services/${provider.id}` }, { label: "Book" }])}
    <section class="checkout-layout">
      <div class="glass-card form-card">
        <span class="eyebrow">Booking flow</span>
        <h1>Choose a visit slot.</h1>
        <div class="form-grid">
          <label>Date
            <input id="booking-date" type="date" required />
          </label>
          <label>Time
            <select id="booking-time">
              <option>09:00 AM</option>
              <option>11:30 AM</option>
              <option>02:00 PM</option>
              <option>05:30 PM</option>
            </select>
          </label>
          <label>Address
            <input id="booking-address" placeholder="Flat, street, landmark" value="Indiranagar, Bengaluru" />
          </label>
          <label>Service notes
            <textarea id="booking-notes" placeholder="Describe the issue">Need a quick inspection and estimate.</textarea>
          </label>
        </div>
        <button id="confirm-booking" class="btn primary">Confirm booking ${icon("arrow")}</button>
      </div>
      <aside class="glass-card summary-card">
        <span class="eyebrow">Summary</span>
        <h2>${provider.provider}</h2>
        <p>${provider.title}</p>
        <div class="summary-lines">
          <span><b>Visit fee</b><b>${money(provider.price)}</b></span>
          <span><b>Platform protection</b><b>₹49</b></span>
          <span><b>Total</b><b>${money(provider.price + 49)}</b></span>
        </div>
      </aside>
    </section>
    <div id="booking-modal" class="modal-backdrop hidden">
      <div class="modal glass-card">
        <div class="card-icon">${icon("check")}</div>
        <h2>Booking confirmed</h2>
        <p>Your provider is reserved. Continue to secure payment to lock the slot.</p>
        <button class="btn primary wide" data-route="/payment/${provider.id}">Proceed to payment</button>
      </div>
    </div>
  `;
};

export const wireBooking = () => {
  const date = document.getElementById("booking-date");
  if (date) date.valueAsDate = new Date(Date.now() + 86400000);
  document.getElementById("confirm-booking")?.addEventListener("click", () => {
    const address = document.getElementById("booking-address")?.value.trim();
    if (!address) {
      showToast("Please add an address before confirming.", "error");
      return;
    }
    document.getElementById("booking-modal")?.classList.remove("hidden");
    showToast("Booking slot reserved.");
  });
};
