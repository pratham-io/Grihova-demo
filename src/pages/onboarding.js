import { categories } from "../data.js";
import { breadcrumbs } from "../components/layout.js";
import { icon, showToast } from "../utils.js";

const steps = ["Personal details", "Service category", "Experience & pricing", "Documents", "Review"];

export const OnboardingPage = () => `
  ${breadcrumbs([{ label: "Home", path: "/home" }, { label: "Provider onboarding" }])}
  <section class="onboarding-shell">
    <div class="glass-card form-card">
      <span class="eyebrow">Provider onboarding</span>
      <h1>Join as a verified service partner.</h1>
      <div class="progress-wrap">
        <div class="progress-bar"><span id="onboarding-progress"></span></div>
        <small id="step-label">Step 1 of 5</small>
      </div>
      <form id="provider-form">
        <div class="step-panel active" data-step="0">
          <label>Full name<input name="name" placeholder="Your name" required /></label>
          <label>Phone number<input name="phone" placeholder="+91 98765 43210" required /></label>
          <label>City<input name="city" placeholder="Bengaluru" required /></label>
        </div>
        <div class="step-panel" data-step="1">
          <label>Primary category
            <select name="category">${categories.map((cat) => `<option>${cat.name}</option>`).join("")}</select>
          </label>
          <label>Service area<input name="area" placeholder="5 km around Indiranagar" required /></label>
        </div>
        <div class="step-panel" data-step="2">
          <label>Years of experience<input name="experience" type="number" min="1" placeholder="5" required /></label>
          <label>Starting price<input name="price" type="number" min="100" placeholder="499" required /></label>
          <label>Special skills<textarea name="skills" placeholder="Leak repair, installations, emergency visits"></textarea></label>
        </div>
        <div class="step-panel" data-step="3">
          <div class="upload-zone">${icon("upload")}<b>Upload ID, license, and certificates</b><span>UI only · PDF or image accepted</span></div>
          <label><input type="checkbox" name="docs" /> I confirm my documents are valid</label>
        </div>
        <div class="step-panel" data-step="4">
          <div class="review-box">
            <h3>Ready for verification</h3>
            <p>Your profile will be reviewed by admin before being listed in marketplace search.</p>
          </div>
        </div>
      </form>
      <div class="button-row">
        <button id="prev-step" class="btn ghost" disabled>Back</button>
        <button id="next-step" class="btn primary">Next ${icon("arrow")}</button>
      </div>
    </div>
    <aside class="glass-card onboarding-aside">
      <h2>Verification stages</h2>
      <div class="timeline">
        ${steps.map((step, i) => `<span class="${i === 0 ? "active" : ""}" data-step-dot="${i}">${step}</span>`).join("")}
      </div>
    </aside>
  </section>
  <div id="onboarding-success" class="modal-backdrop hidden">
    <div class="modal glass-card">
      <div class="card-icon">${icon("check")}</div>
      <h2>Application submitted</h2>
      <p>Admin verification can now approve or reject this provider from the dashboard.</p>
      <button class="btn primary wide" data-route="/admin">Go to admin dashboard</button>
    </div>
  </div>
`;

export const wireOnboarding = () => {
  let step = 0;
  const update = () => {
    document.querySelectorAll(".step-panel").forEach((panel) => panel.classList.toggle("active", Number(panel.dataset.step) === step));
    document.querySelectorAll("[data-step-dot]").forEach((dot) => dot.classList.toggle("active", Number(dot.dataset.stepDot) <= step));
    document.getElementById("prev-step").disabled = step === 0;
    document.getElementById("next-step").innerHTML = step === 4 ? "Submit application" : `Next ${icon("arrow")}`;
    document.getElementById("onboarding-progress").style.width = `${((step + 1) / 5) * 100}%`;
    document.getElementById("step-label").textContent = `Step ${step + 1} of 5`;
  };

  document.getElementById("prev-step")?.addEventListener("click", () => {
    step = Math.max(0, step - 1);
    update();
  });

  document.getElementById("next-step")?.addEventListener("click", () => {
    const active = document.querySelector(`.step-panel[data-step="${step}"]`);
    const invalid = [...active.querySelectorAll("input[required], textarea[required]")].some((field) => !field.value.trim());
    if (invalid) {
      showToast("Please complete required fields.", "error");
      return;
    }
    if (step < 4) {
      step += 1;
      update();
      return;
    }
    document.getElementById("onboarding-success")?.classList.remove("hidden");
    showToast("Provider application submitted.");
  });

  update();
};
