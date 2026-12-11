// Cart data + cart page.
const Cart = {
  items() {
    // Keep only items that still exist in the product list
    return Store.get("cart", []).filter(i => PRODUCTS.some(p => p.id === i.id));
  },
  save(items) {
    Store.set("cart", items);
    Cart.updateBadge();
  },
  add(id, qty = 1) {
    const items = Cart.items();
    const found = items.find(i => i.id === id);
    if (found) found.qty = Math.min(found.qty + qty, 99);
    else items.push({ id, qty: Math.min(qty, 99) });
    Cart.save(items);
    showToast("Added to cart");
  },
  setQty(id, qty) {
    Cart.save(Cart.items().map(i => i.id === id ? { id, qty: Math.max(1, Math.min(qty, 99)) } : i));
  },
  remove(id) { Cart.save(Cart.items().filter(i => i.id !== id)); },
  count() { return Cart.items().reduce((sum, i) => sum + i.qty, 0); },
  totals() {
    const subtotal = Cart.items().reduce((sum, i) => sum + PRODUCTS.find(p => p.id === i.id).price * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 5;
    return { subtotal, shipping, total: subtotal + shipping };
  },
  updateBadge() {
    const badge = document.querySelector("#cart-count");
    if (badge) badge.textContent = Cart.count();
  }
};

function summaryHtml() {
  const t = Cart.totals();
  return `<p><span>Subtotal</span><span>${money(t.subtotal)}</span></p>
    <p><span>Shipping (free from $100)</span><span>${money(t.shipping)}</span></p>
    <p class="total"><span>Total</span><span>${money(t.total)}</span></p>`;
}

function renderCart() {
  const box = document.querySelector("#cart-items");
  if (!box) return;
  const items = Cart.items();
  const summary = document.querySelector("#cart-summary");
  summary.hidden = items.length === 0;
  if (!items.length) {
    box.innerHTML = `<p class="empty">Your cart is empty. <a href="shop.html">Go shopping</a></p>`;
    return;
  }
  box.innerHTML = items.map(i => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return `<div class="cart-row" data-id="${p.id}">
      <img src="${ROOT}assets/images/products/${p.image}" alt="${p.name}">
      <div class="cart-name"><strong>${p.name}</strong><span>${money(p.price)}</span></div>
      <div class="qty">
        <button data-action="minus" aria-label="Decrease quantity">−</button>
        <span>${i.qty}</span>
        <button data-action="plus" aria-label="Increase quantity">+</button>
      </div>
      <strong class="line-total">${money(p.price * i.qty)}</strong>
      <button class="link-btn" data-action="remove">Remove</button>
    </div>`;
  }).join("");
  document.querySelector("#summary-lines").innerHTML = summaryHtml();
}

const cartBox = document.querySelector("#cart-items");
if (cartBox) {
  cartBox.addEventListener("click", e => {
    const action = e.target.dataset.action;
    if (!action) return;
    const id = Number(e.target.closest(".cart-row").dataset.id);
    const item = Cart.items().find(i => i.id === id);
    if (action === "plus") Cart.setQty(id, item.qty + 1);
    if (action === "minus") Cart.setQty(id, item.qty - 1);
    if (action === "remove") Cart.remove(id);
    renderCart();
  });
  renderCart();
}
