// Product cards: home page (featured + categories) and shop page (search, filter, sort).
function productCard(p) {
  return `<article class="card">
    <a href="${PAGES}product-details.html?id=${p.id}">
      <img src="${ROOT}assets/images/products/${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
    </a>
    <p class="meta">${p.category} · ★ ${p.rating}</p>
    <div class="card-bottom"><strong>${money(p.price)}</strong>
      <button class="btn" data-add="${p.id}">Add to cart</button></div>
  </article>`;
}

document.addEventListener("click", e => {
  if (e.target.dataset.add) Cart.add(Number(e.target.dataset.add));
});

const featured = document.querySelector("#featured");
if (featured) featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

const categoryBox = document.querySelector("#categories");
if (categoryBox) {
  categoryBox.innerHTML = CATEGORIES.map(c =>
    `<a class="category" href="pages/shop.html?category=${c}">
      <img src="assets/images/categories/${c.toLowerCase()}.png" alt=""><span>${c}</span></a>`).join("");
}

const grid = document.querySelector("#product-grid");
if (grid) {
  const search = document.querySelector("#search");
  const category = document.querySelector("#category");
  const sort = document.querySelector("#sort");
  category.innerHTML += CATEGORIES.map(c => `<option>${c}</option>`).join("");
  const wanted = new URLSearchParams(location.search).get("category");
  if (CATEGORIES.includes(wanted)) category.value = wanted;

  const render = () => {
    const text = search.value.trim().toLowerCase();
    const list = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(text) && (category.value === "all" || p.category === category.value));
    if (sort.value === "low") list.sort((a, b) => a.price - b.price);
    if (sort.value === "high") list.sort((a, b) => b.price - a.price);
    if (sort.value === "rating") list.sort((a, b) => b.rating - a.rating);
    grid.innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty">No products found.</p>`;
  };
  [search, category, sort].forEach(el => el.addEventListener("input", render));
  render();
}
