// Order summary + place order (no real payment).
const box = document.querySelector("#checkout");

if (requireLogin()) {
  api("/cart").then(items => {
    if (!items.length) {
      box.innerHTML = `<p class="empty">Your cart is empty. <a href="shop.html">Go shopping</a></p>`;
      return;
    }
    document.querySelector("#order-summary").innerHTML = items.map(i =>
      `<p><span>${escapeHtml(i.name)} × ${i.qty}</span><span>${money(i.price * i.qty)}</span></p>`).join("") + summaryHtml(items);

    const form = document.querySelector("#checkout-form");
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const button = form.querySelector("button");
      button.disabled = true;
      const val = id => document.querySelector("#" + id).value;
      try {
        const order = await api("/orders", "POST", {
          fullName: val("fullname"), phone: val("phone"), address: val("address"),
          city: val("city"), payment: val("payment")
        });
        Cart.setBadge([]);
        box.innerHTML = `<div class="success"><h2>Order placed ✔</h2>
          <p>Your order number is <strong>#${order.id}</strong>. Total: ${money(order.total)}</p>
          <a class="btn" href="shop.html">Continue shopping</a></div>`;
      } catch (err) {
        button.disabled = false;
        showToast(err.message);
      }
    });
  }).catch(err => showError(box, err));
}
