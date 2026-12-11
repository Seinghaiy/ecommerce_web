// Cart is saved in MySQL for each logged-in user.
const Cart = {
  setBadge(items) {
    const badge = document.querySelector("#cart-count");
    if (badge) badge.textContent = items.reduce((sum, i) => sum + i.qty, 0);
  },
  async refresh() {
    if (!Store.get("token", null)) return Cart.setBadge([]);
    try { Cart.setBadge(await api("/cart")); } catch (e) {}
  },
  async add(productId, qty = 1) {
    if (!requireLogin()) return;
    try {
      Cart.setBadge(await api("/cart", "POST", { productId, qty }));
      showToast("Added to cart");
    } catch (err) {
      if (err.status === 401) requireLogin();
      else showToast(err.message);
    }
  },
  totals(items) {
    const subtotal = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0) / 100;
    const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 5;
    return { subtotal, shipping, total: subtotal + shipping };
  }
};

function summaryHtml(items) {
  const t = Cart.totals(items);
  return `<p><span>Subtotal</span><span>${money(t.subtotal)}</span></p>
    <p><span>Shipping (free from $100)</span><span>${money(t.shipping)}</span></p>
    <p class="total"><span>Total</span><span>${money(t.total)}</span></p>`;
}

// Cart page
const cartBox = document.querySelector("#cart-items");
if (cartBox && requireLogin()) {
  const summary = document.querySelector("#cart-summary");
  let items = [];

  const render = () => {
    Cart.setBadge(items);
    summary.hidden = !items.length;
    cartBox.innerHTML = items.length ? items.map(i => `<div class="cart-row" data-id="${i.id}">
        <img src="${productImage(i)}" alt="${escapeHtml(i.name)}">
        <div class="cart-name"><strong>${escapeHtml(i.name)}</strong><span>${money(i.price)}</span></div>
        <div class="qty">
          <button data-action="minus" aria-label="Decrease quantity">−</button>
          <span>${i.qty}</span>
          <button data-action="plus" aria-label="Increase quantity">+</button>
        </div>
        <strong class="line-total">${money(i.price * i.qty)}</strong>
        <button class="link-btn" data-action="remove">Remove</button>
      </div>`).join("") : `<p class="empty">Your cart is empty. <a href="shop.html">Go shopping</a></p>`;
    document.querySelector("#summary-lines").innerHTML = summaryHtml(items);
  };

  cartBox.addEventListener("click", async e => {
    const action = e.target.dataset.action;
    if (!action) return;
    const id = Number(e.target.closest(".cart-row").dataset.id);
    const item = items.find(i => i.id === id);
    try {
      if (action === "remove") items = await api("/cart/" + id, "DELETE");
      else {
        const qty = item.qty + (action === "plus" ? 1 : -1);
        if (qty < 1) return;
        items = await api("/cart/" + id, "PUT", { qty });
      }
      render();
    } catch (err) { showToast(err.message); }
  });

  summary.hidden = true;
  api("/cart").then(data => { items = data; render(); }).catch(err => showError(cartBox, err));
}
