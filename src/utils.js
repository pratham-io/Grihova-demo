export const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export const getHashParts = () => {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash ? hash.split("/") : ["home"];
};

export const navigateTo = (path) => {
  window.location.hash = path.startsWith("/") ? path : `/${path}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

export const icon = (name) => {
  const icons = {
    pipe: '<svg viewBox="0 0 24 24"><path d="M4 7h9a4 4 0 0 1 4 4v1h3v5h-8v-5h3v-1a2 2 0 0 0-2-2H4z"/><path d="M4 5h5v6H4z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="m13 2-9 12h7l-1 8 10-13h-7z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24"><path d="M12 2 9 9l-7 3 7 3 3 7 3-7 7-3-7-3z"/><path d="M19 2v4M17 4h4M5 18v4M3 20h4"/></svg>',
    helmet: '<svg viewBox="0 0 24 24"><path d="M3 14a9 9 0 0 1 18 0v3H3z"/><path d="M8 14V6M16 14V6M2 17h20v3H2z"/></svg>',
    medical: '<svg viewBox="0 0 24 24"><path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/></svg>',
    scale: '<svg viewBox="0 0 24 24"><path d="M12 3v18M5 7h14M7 7l-4 7h8zM17 7l-4 7h8z"/><path d="M8 21h8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5z"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3z"/><path d="M9 3v15M15 6v15"/></svg>',
    upload: '<svg viewBox="0 0 24 24"><path d="M12 16V3M7 8l5-5 5 5"/><path d="M4 16v4h16v-4"/></svg>',
    card: '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z"/><path d="M3 10h18M7 15h4"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="m4 12 5 5L20 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  };
  return icons[name] || icons.arrow;
};

export const showToast = (message, variant = "success") => {
  const root = document.getElementById("toast-root");
  const toast = document.createElement("div");
  toast.className = `toast toast-${variant}`;
  toast.textContent = message;
  root.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 260);
  }, 3000);
};

export const emptyState = (title, text) => `
  <div class="empty-state">
    <div class="icon-badge">${icon("shield")}</div>
    <h3>${title}</h3>
    <p>${text}</p>
  </div>
`;
