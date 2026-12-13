
const productContainer = document.querySelector("#product-detail");

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const product = products.find(item => item.id === productId);

if (!product) {
  productContainer.innerHTML = `
    <h1>Product not found</h1>
    <a href="products.html">Back to shop</a>
  `;
} else {
  productContainer.innerHTML = `
    <div class="product-detail">

      <div>
        <img
          class="product-detail-image"
          src="${product.image}"
          alt="${product.name}"
        >
      </div>

      <div class="product-detail-info">

        <p class="eyebrow">${product.category}</p>

        <h1>${product.name}</h1>

        <p class="product-price">
          €${product.price.toFixed(2)}
        </p>

        <p>${product.description}</p>

        <label for="product-size">Select size</label>

        <select id="product-size">
          <option value="">Choose a size</option>
          ${product.sizes.map(size =>
            `<option value="${size}">${size}</option>`
          ).join("")}
        </select>

        <label for="product-quantity">Quantity</label>

        <input
          type="number"
          id="product-quantity"
          value="1"
          min="1"
          max="10"
        >

        <button class="button" id="add-product-to-cart">
          Add to cart
        </button>

        <p id="cart-message"></p>

      </div>

    </div>
  `;

  document.querySelector("#add-product-to-cart")
    .addEventListener("click", function () {

      const size = document.querySelector("#product-size").value;

      const quantity = Number(
        document.querySelector("#product-quantity").value
      );

      if (!size) {
        alert("Please select a size.");
        return;
      }

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        alert("Please enter a quantity between 1 and 10.");
        return;
      }

      const cart = JSON.parse(
        localStorage.getItem("fitzone-cart") || "[]"
      );

      const existingItem = cart.find(item =>
        item.id === product.id && item.size === size
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          size: size,
          quantity: quantity
        });
      }

      localStorage.setItem("fitzone-cart", JSON.stringify(cart));

      document.querySelector("#cart-message").textContent =
        "Product added to cart successfully!";
    });
}
