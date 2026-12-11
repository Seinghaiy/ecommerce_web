// Order summary + place order (demo: no real payment).
const form = document.querySelector("#checkout-form");
const orderSummary = document.querySelector("#order-summary");

if (!Cart.items().length) {
  document.querySelector("#checkout").innerHTML = `<p class="empty">Your cart is empty. <a href="shop.html">Go shopping</a></p>`;
} else {
  orderSummary.innerHTML = Cart.items().map(i => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return `<p><span>${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></p>`;
  }).join("") + summaryHtml();

  form.addEventListener("submit", e => {
    e.preventDefault();
    const order = { number: "ORD-" + Date.now().toString().slice(-6), items: Cart.items(), total: Cart.totals().total };
    Store.set("orders", [...Store.get("orders", []), order]);
    Cart.save([]);
    document.querySelector("#checkout").innerHTML = `<div class="success"><h2>Order placed ✔</h2>
      <p>Your order number is <strong>${order.number}</strong>. Total: ${money(order.total)}</p>
      <a class="btn" href="shop.html">Continue shopping</a></div>`;
  });
}
