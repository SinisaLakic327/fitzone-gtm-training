
const cartContainer = document.querySelector("#cart-container");

function getCart() {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem("fitzone-cart") || "[]"
    );

    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    console.error("Could not read cart data:", error);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("fitzone-cart", JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty</h2>
        <p>You haven't added any products yet.</p>
        <a class="button" href="products.html">Continue shopping</a>
      </div>
    `;
    return;
  }

  let subtotal = 0;

  const cartItemsHTML = cart.map((item, index) => {
    const product = products.find(
      product => product.id === item.id
    );

    const itemPrice = Number(item.price);
    const quantity = Number(item.quantity);

    if (
      !product ||
      !Number.isFinite(itemPrice) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return "";
    }

    const lineTotal = itemPrice * quantity;
    subtotal += lineTotal;

    const image = product.image || "";
    const name = product.name || item.name || "Product";
    const size = item.size || "Not specified";

    return `
      <article class="cart-item">

        <img
          class="cart-item-image"
          src="${image}"
          alt="${name}"
        >

        <div class="cart-item-info">
          <h3>${name}</h3>

          <p>Size: ${size}</p>

          <p>Price: €${itemPrice.toFixed(2)}</p>

          <div class="cart-quantity">
            <button
              class="quantity-button"
              data-action="decrease"
              data-index="${index}"
              aria-label="Decrease quantity"
              ${quantity <= 1 ? "disabled" : ""}
            >−</button>

            <span>${quantity}</span>

            <button
              class="quantity-button"
              data-action="increase"
              data-index="${index}"
              aria-label="Increase quantity"
            >+</button>
          </div>

          <button
            class="remove-item"
            data-action="remove"
            data-index="${index}"
          >
            Remove
          </button>
        </div>

        <p class="cart-item-total">
          €${lineTotal.toFixed(2)}
        </p>

      </article>
    `;
  }).join("");

  cartContainer.innerHTML = `
    <div class="cart-layout">

      <div class="cart-items">
        ${cartItemsHTML}
      </div>

      <aside class="cart-summary">
        <h2>Order Summary</h2>

        <div class="summary-row">
          <span>Subtotal</span>
          <span>€${subtotal.toFixed(2)}</span>
        </div>

        <div class="summary-row">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>

        <div class="summary-row summary-total">
          <strong>Total</strong>
          <strong>€${subtotal.toFixed(2)}</strong>
        </div>

        <a class="button checkout-button" href="checkout.html">
          Continue to checkout
        </a>

        <a class="continue-shopping" href="products.html">
          Continue shopping
        </a>
      </aside>

    </div>
  `;
}

cartContainer.addEventListener("click", function(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const index = Number(button.dataset.index);

  const cart = getCart();

  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= cart.length
  ) {
    return;
  }

  if (action === "increase") {
    cart[index].quantity += 1;
  }

  if (action === "decrease") {
    if (cart[index].quantity > 1) {
      cart[index].quantity -= 1;
    }
  }

  if (action === "remove") {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCart();
});

renderCart();
