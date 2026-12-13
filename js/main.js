
function createProductCard(product) {
  return `
    <article class="product-card">
      <a href="product.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}">
      </a>

      <div class="product-info">
        <p class="product-category">${product.category}</p>

        <h3>
          <a href="product.html?id=${product.id}">
            ${product.name}
          </a>
        </h3>

        <p class="product-price">€${product.price.toFixed(2)}</p>

        <a class="button" href="product.html?id=${product.id}">
          View product
        </a>
      </div>
    </article>
  `;
}


const featuredContainer = document.querySelector("#featured-products");
const allProductsContainer = document.querySelector("#all-products");

if (featuredContainer) {
  featuredContainer.innerHTML = products
    .slice(0, 3)
    .map(createProductCard)
    .join("");
}

if (allProductsContainer) {
  allProductsContainer.innerHTML = products
    .map(createProductCard)
    .join("");
}

document.addEventListener("click", function (event) {
  const button = event.target.closest(".add-to-cart");

  if (!button) return;

  const product = products.find(
    item => item.id === button.dataset.productId
  );

  if (!product) return;

  const cart = JSON.parse(localStorage.getItem("fitzone-cart") || "[]");
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  localStorage.setItem("fitzone-cart", JSON.stringify(cart));

  button.textContent = "Added!";
  setTimeout(() => {
    button.textContent = "Add to cart";
  }, 1200);
});
