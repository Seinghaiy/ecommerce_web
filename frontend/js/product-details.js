// Shows one product, chosen by ?id= in the address.
const detail = document.querySelector("#product-detail");
const productId = Number(new URLSearchParams(location.search).get("id"));

api("/products/" + (productId || 0)).then(p => {
  document.title = p.name + " | MyShop";
  detail.innerHTML = `<div class="detail">
    <img src="${productImage(p)}" alt="${escapeHtml(p.name)}">
    <div>
      <p class="meta">${escapeHtml(p.category)} · ★ ${p.rating} · ${p.stock} in stock</p>
      <h1>${escapeHtml(p.name)}</h1>
      <p class="price">${money(p.price)}</p>
      <p>${escapeHtml(p.description || "")}</p>
      <label for="quantity">Quantity</label>
      <input id="quantity" type="number" min="1" max="${p.stock}" value="1">
      <button class="btn" id="add-detail">Add to cart</button>
    </div></div>`;
  document.querySelector("#add-detail").addEventListener("click", () =>
    Cart.add(p.id, Number(document.querySelector("#quantity").value)));
}).catch(err => showError(detail, err));
