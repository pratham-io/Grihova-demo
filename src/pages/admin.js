import { adminRows } from "../data.js";
import { breadcrumbs } from "../components/layout.js";
import { statCard } from "../components/cards.js";
import { showToast } from "../utils.js";

const table = (headers, rows, actions = false) => `
  <table>
    <thead><tr>${headers.map((head) => `<th>${head}</th>`).join("")}${actions ? "<th>Actions</th>" : ""}</tr></thead>
    <tbody>
      ${rows.map((row) => `
        <tr>
          ${row.map((cell) => `<td>${cell}</td>`).join("")}
          ${actions ? '<td><button class="table-action approve">Approve</button><button class="table-action reject">Reject</button></td>' : ""}
        </tr>
      `).join("")}
    </tbody>
  </table>
`;

export const AdminPage = () => `
  ${breadcrumbs([{ label: "Home", path: "/home" }, { label: "Admin" }])}
  <section class="admin-layout">
    <aside class="admin-sidebar glass-card">
      <b>Admin Console</b>
      ${["Users", "Verification", "Bookings", "Analytics"].map((item, i) => `<button class="${i === 0 ? "active" : ""}" data-admin-tab="${item.toLowerCase()}">${item}</button>`).join("")}
    </aside>
    <div class="admin-content">
      <div class="grid four">
        ${statCard("GMV", "₹24.8L", "+12.8%")}
        ${statCard("Bookings", "3,842", "+9.1%")}
        ${statCard("Providers", "1,120", "84 pending")}
        ${statCard("CSAT", "4.82", "+0.13")}
      </div>
      <section class="glass-card admin-panel active" data-panel="users">
        <div class="section-heading"><h2>Users</h2><span>Customers and providers</span></div>
        ${table(["ID", "Name", "Type", "Status"], adminRows.users)}
      </section>
      <section class="glass-card admin-panel" data-panel="verification">
        <div class="section-heading"><h2>Verification panel</h2><span>Review provider applications</span></div>
        ${table(["Provider", "Category", "Documents", "Risk"], [
          ["VoltWise Services", "Electrical", "3 files", "Low"],
          ["MediQuick Home", "Medical", "5 files", "Medium"],
          ["CivilWorks Co.", "Construction", "2 files", "Low"],
        ], true)}
      </section>
      <section class="glass-card admin-panel" data-panel="bookings">
        <div class="section-heading"><h2>Bookings</h2><span>Operational queue</span></div>
        ${table(["Booking", "Category", "Provider", "Payment", "Status"], adminRows.bookings)}
      </section>
      <section class="glass-card admin-panel" data-panel="analytics">
        <div class="section-heading"><h2>Analytics</h2><span>UI-only charts</span></div>
        <div class="chart-grid">
          <div class="bar-chart">${[58, 84, 62, 91, 76, 68, 95].map((value) => `<span style="height:${value}%"></span>`).join("")}</div>
          <div class="donut-chart"><span>72%</span></div>
        </div>
      </section>
    </div>
  </section>
`;

export const wireAdmin = () => {
  document.querySelectorAll("[data-admin-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-admin-tab]").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll("[data-panel]").forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      document.querySelector(`[data-panel="${button.dataset.adminTab}"]`)?.classList.add("active");
    });
  });
  document.querySelectorAll(".table-action").forEach((button) => {
    button.addEventListener("click", () => showToast(`${button.textContent} action queued.`));
  });
};
