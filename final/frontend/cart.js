// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(productId, quantity = 1) {
  const cart = getCart();

  // Check whether product already exists
  const existingProduct = cart.find((item) => item.productId === productId);

  if (existingProduct) {
    existingProduct.quantity += quantity;
  } else {
    cart.push({
      productId: productId,
      quantity: quantity,
    });
  }

  saveCart(cart);
  updateCartCount();

  alert("Product added to cart!");
}

// Update cart count in navbar
function updateCartCount() {
  const cart = getCart();

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const cartCount = document.getElementById("cart-count");

  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

// Update count when page loads
updateCartCount();
