async function displayCart() {
  try {
    // Fetch product information from the backend API
    const response = await fetch("http://localhost:5000/api/products");

    if (!response.ok) {
      throw new Error("Could not load products");
    }

    const products = await response.json();

    // Get cart items
    const cart = getCart();

    const cartItems = document.getElementById("cart-items");

    // Check if cart is empty
    if (cart.length === 0) {
      cartItems.innerHTML = `
                <div class="card p-4 text-center">
                    <h4>Your cart is empty!</h4>
                    <p class="text-muted">Add some products to get started.</p>
                    <a href="index.html" class="btn add-btn">
                        Start Shopping
                    </a>
                </div>
            `;

      document.getElementById("cart-total").textContent = "Rs. 0";
      document.getElementById("checkout-button").style.display = "none";

      return;
    }

    // Match cart items with product information
    const cartProducts = cart
      .map((item) => {
        const product = products.find(
          (product) => product.id === item.productId,
        );

        if (!product) return null;

        return {
          ...product,
          quantity: item.quantity,
        };
      })
      .filter((product) => product !== null);

    // Display cart products
    cartItems.innerHTML = cartProducts
      .map(
        (product) => `
                    <div class="card p-3 mb-3">
                        <div class="row align-items-center g-3">

                            <div class="col-4 col-md-3">
                                <img
                                    src="${product.image}"
                                    alt="${product.name}"
                                    class="img-fluid rounded"
                                >
                            </div>

                            <div class="col-8 col-md-9">
                                <h5>${product.name}</h5>

                                <p class="price mb-2">
                                    Rs. ${product.price.toLocaleString("en-PK")}
                                </p>

                                <div class="d-flex align-items-center gap-2">

                                    <button
                                        class="btn btn-outline-secondary quantity-btn"
                                        data-id="${product.id}"
                                        data-action="decrease"
                                    >
                                        -
                                    </button>

                                    <span>${product.quantity}</span>

                                    <button
                                        class="btn btn-outline-secondary quantity-btn"
                                        data-id="${product.id}"
                                        data-action="increase"
                                    >
                                        +
                                    </button>

                                    <button
                                        class="btn btn-danger btn-sm ms-auto remove-btn"
                                        data-id="${product.id}"
                                    >
                                        Remove
                                    </button>

                                </div>

                                <p class="mt-2 mb-0">
                                    Subtotal: Rs.
                                    ${(product.price * product.quantity).toLocaleString("en-PK")}
                                </p>
                            </div>

                        </div>
                    </div>
                `,
      )
      .join("");

    // Calculate total
    const total = cartProducts.reduce(
      (sum, product) => sum + product.price * product.quantity,
      0,
    );

    document.getElementById("cart-total").textContent =
      `Rs. ${total.toLocaleString("en-PK")}`;

    // Show checkout button
    document.getElementById("checkout-button").style.display = "inline-block";

    // Attach quantity button events
    document.querySelectorAll(".quantity-btn").forEach((button) => {
      button.addEventListener("click", function () {
        const productId = Number(this.dataset.id);
        const action = this.dataset.action;

        updateQuantity(productId, action);
      });
    });

    // Attach remove button events
    document.querySelectorAll(".remove-btn").forEach((button) => {
      button.addEventListener("click", function () {
        const productId = Number(this.dataset.id);

        removeFromCart(productId);
      });
    });
  } catch (error) {
    console.error("Cart error:", error);
  }
}

// Update product quantity
function updateQuantity(productId, action) {
  const cart = getCart();

  const product = cart.find((item) => item.productId === productId);

  if (product) {
    if (action === "increase") {
      product.quantity++;
    } else if (action === "decrease") {
      product.quantity--;
    }

    const updatedCart = cart.filter((item) => item.quantity > 0);

    saveCart(updatedCart);
    updateCartCount();
    displayCart();
  }
}

// Remove product completely
function removeFromCart(productId) {
  const cart = getCart();

  const updatedCart = cart.filter((item) => item.productId !== productId);

  saveCart(updatedCart);
  updateCartCount();
  displayCart();
}

// Display cart when page loads
displayCart();

// Refresh cart when returning to this page using browser Back
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    updateCartCount();
    displayCart();
  }
});
