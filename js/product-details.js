// Shows one product, chosen by ?id= in the address.
const id = Number(new URLSearchParams(location.search).get("id"));
const product = PRODUCTS.find(p => p.id === id);
const detail = document.querySelector("#product-detail");

if (!product) {
  detail.innerHTML = `<p class="empty">Product not found. <a href="shop.html">Back to shop</a></p>`;
} else {
  document.title = product.name + " | MyShop";
  detail.innerHTML = `<div class="detail">
    <img src="../assets/images/products/${product.image}" alt="${product.name}">
    <div>
      <p class="meta">${product.category} · ★ ${product.rating}</p>
      <h1>${product.name}</h1>
      <p class="price">${money(product.price)}</p>
      <p>${product.description}</p>
      <label for="quantity">Quantity</label>
      <input id="quantity" type="number" min="1" max="99" value="1">
      <button class="btn" id="add-detail">Add to cart</button>
    </div></div>`;
  document.querySelector("#add-detail").addEventListener("click", () => {
    const qty = Math.floor(Number(document.querySelector("#quantity").value));
    Cart.add(product.id, qty >= 1 ? qty : 1);
  });
}
