import { providers } from "../data.js";
import { breadcrumbs } from "../components/layout.js";
import { icon, money, showToast } from "../utils.js";

export const PaymentPage = (state) => {
  const provider = providers.find((item) => item.id === state.params.providerId) || providers[0];
  return `
    ${breadcrumbs([{ label: "Home", path: "/home" }, { label: "Book", path: `/book/${provider.id}` }, { label: "Payment" }])}
    <section class="checkout-layout">
      <div class="glass-card form-card">
        <span class="eyebrow">Secure checkout</span>
        <h1>Select payment method.</h1>
        <div class="payment-options" role="radiogroup">
          ${["UPI", "Card", "Wallet"].map((method, index) => `
            <button class="payment-option ${index === 0 ? "selected" : ""}" data-method="${method}">
              <span>${icon(method === "Card" ? "card" : "shield")}</span>
              <b>${method}</b>
              <small>${method === "UPI" ? "Instant bank transfer" : method === "Card" ? "Credit or debit card" : "Use wallet balance"}</small>
            </button>
          `).join("")}
        </div>
        <button id="pay-button" class="btn primary">Pay ${money(provider.price + 49)} ${icon("arrow")}</button>
        <div id="payment-state" class="payment-state hidden">
          <div class="spinner"></div>
          <span>Processing payment securely...</span>
        </div>
      </div>
      <aside class="glass-card summary-card">
        <span class="eyebrow">Payment summary</span>
        <h2>${provider.provider}</h2>
        <div class="summary-lines">
          <span><b>Service</b><b>${money(provider.price)}</b></span>
          <span><b>Protection</b><b>₹49</b></span>
          <span><b>Total payable</b><b>${money(provider.price + 49)}</b></span>
        </div>
        <p class="muted">Payment success unlocks live provider tracking.</p>
      </aside>
    </section>
  `;
};

export const wirePayment = (state) => {
  document.querySelectorAll(".payment-option").forEach((option) => {
    option.addEventListener("click", () => {
      document.querySelectorAll(".payment-option").forEach((item) => item.classList.remove("selected"));
      option.classList.add("selected");
    });
  });

  document.getElementById("pay-button")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    document.getElementById("payment-state")?.classList.remove("hidden");
    showToast("Payment processing started.");
    setTimeout(() => {
      showToast("Payment successful. Tracking is live.");
      window.location.hash = `/tracking/${state.params.providerId}`;
    }, 1500);
  });
};
