// Builds the navbar and footer once, so you don't repeat them in every page.
(function () {
  const user = Store.get("token", null) && Store.get("currentUser", null);
  const current = location.pathname.split("/").pop() || "index.html";
  const link = (href, file, text) =>
    `<a href="${href}" class="${current === file ? "active" : ""}">${text}</a>`;

  document.querySelector("#navbar").innerHTML = `
    <nav class="navbar container">
      <a class="logo" href="${ROOT}index.html"><img src="${ROOT}assets/icons/logo.svg" alt="">MyShop</a>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>
      <div class="nav-links">
        ${link(ROOT + "index.html", "index.html", "Home")}
        ${link(PAGES + "shop.html", "shop.html", "Shop")}
        ${link(PAGES + "about.html", "about.html", "About")}
        ${link(PAGES + "contact.html", "contact.html", "Contact")}
        ${user ? `<span class="hello">Hi, ${escapeHtml(user.name)}</span><button class="link-btn" id="logout">Logout</button>`
               : link(PAGES + "login.html", "login.html", "Login")}
        <a href="${PAGES}cart.html" class="cart-link">Cart <span id="cart-count">0</span></a>
      </div>
    </nav>`;

  document.querySelector("#footer").innerHTML =
    `<div class="container"><p>© ${new Date().getFullYear()} MyShop. Practice project.</p></div>`;

  const btn = document.querySelector(".menu-btn");
  btn.addEventListener("click", () => {
    const open = document.querySelector(".nav-links").classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  const logout = document.querySelector("#logout");
  if (logout) logout.addEventListener("click", () => { Store.remove("token"); Store.remove("currentUser"); location.href = ROOT + "index.html"; });

  Cart.refresh();
})();
