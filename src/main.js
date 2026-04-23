import { appShell, wireGlobalEvents } from "./components/layout.js";
import { HomePage } from "./pages/home.js";
import { CategoriesPage } from "./pages/categories.js";
import { ListingPage, wireListing } from "./pages/listing.js";
import { DetailPage } from "./pages/detail.js";
import { BookingPage, wireBooking } from "./pages/booking.js";
import { PaymentPage, wirePayment } from "./pages/payment.js";
import { TrackingPage } from "./pages/tracking.js";
import { ReviewsPage, wireReviews } from "./pages/reviews.js";
import { OnboardingPage, wireOnboarding } from "./pages/onboarding.js";
import { AdminPage, wireAdmin } from "./pages/admin.js";
import { getHashParts, navigateTo } from "./utils.js";

const parseState = () => {
  const rawHash = window.location.hash.replace(/^#\/?/, "");
  const [path, queryString = ""] = rawHash.split("?");
  const parts = path ? path.split("/") : ["home"];
  return { parts, query: Object.fromEntries(new URLSearchParams(queryString)), params: {} };
};

const resolveRoute = (state) => {
  const [root, second, third] = state.parts;

  if (!window.location.hash) {
    navigateTo("/home");
    return { html: HomePage(), wire: () => {} };
  }

  if (root === "home") return { html: HomePage(), wire: () => {} };
  if (root === "categories" && !second) return { html: CategoriesPage(), wire: () => {} };
  if (root === "categories" && third === "services") {
    state.params.categoryId = second;
    return { html: ListingPage(state), wire: () => wireListing(state) };
  }
  if (root === "services") {
    state.params.providerId = second;
    return { html: DetailPage(state), wire: () => {} };
  }
  if (root === "book") {
    state.params.providerId = second;
    return { html: BookingPage(state), wire: wireBooking };
  }
  if (root === "payment") {
    state.params.providerId = second;
    return { html: PaymentPage(state), wire: () => wirePayment(state) };
  }
  if (root === "tracking") {
    state.params.providerId = second;
    return { html: TrackingPage(state), wire: () => {} };
  }
  if (root === "reviews") {
    state.params.providerId = second;
    return { html: ReviewsPage(state), wire: wireReviews };
  }
  if (root === "onboarding") return { html: OnboardingPage(), wire: wireOnboarding };
  if (root === "admin") return { html: AdminPage(), wire: wireAdmin };

  return { html: HomePage(), wire: () => {} };
};

const revealOnScroll = () => {
  const elements = document.querySelectorAll(".scroll-reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("revealed");
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
};

const closeModals = () => {
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) backdrop.classList.add("hidden");
    });
  });
};

const render = () => {
  const state = parseState();
  const route = resolveRoute(state);
  document.getElementById("app").innerHTML = appShell(route.html);
  wireGlobalEvents();
  route.wire();
  closeModals();
  revealOnScroll();
};

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);

window.marketplaceDebug = { getHashParts };
