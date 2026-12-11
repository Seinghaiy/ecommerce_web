// Shared helpers used on every page.
const inPages = location.pathname.includes("/pages/");
const ROOT = inPages ? "../" : "";
const PAGES = inPages ? "" : "pages/";

const money = n => "$" + Number(n).toFixed(2);

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML.replace(/"/g, "&quot;");
}

const productImage = p => `${ROOT}assets/images/products/${encodeURIComponent(p.image)}`;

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
  toast.timer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function showError(box, err) {
  box.innerHTML = `<p class="empty">${escapeHtml(err.message)}</p>`;
}

// Send visitors to the login page when a page or action needs an account
function requireLogin() {
  if (Store.get("token", null)) return true;
  location.href = PAGES + "login.html";
  return false;
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    contactForm.reset();
    showToast("Demo only: your message was not sent anywhere.");
  });
}
