// Shared helpers used on every page.
const inPages = location.pathname.includes("/pages/");
const ROOT = inPages ? "../" : "";
const PAGES = inPages ? "" : "pages/";

const money = n => "$" + n.toFixed(2);

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toast.classList.remove("show"), 2000);
}

// Contact form (contact.html)
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    contactForm.reset();
    showToast("Demo only: your message was not sent anywhere.");
  });
}
