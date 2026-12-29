async function loadProductDetails() {
  try {
    // Get product ID from URL
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    // Fetch individual product from backend API
    const response = await fetch(
      `http://localhost:5000/api/products/${productId}`,
    );

    if (!response.ok) {
      throw new Error("Product not found");
    }

    const product = await response.json();

    // Display product information
    document.getElementById("product-image").src = product.image;
    document.getElementById("product-image").alt = product.name;

    document.getElementById("product-name").textContent = product.name;

    document.getElementById("product-price").textContent =
      `Rs. ${product.price.toLocaleString("en-PK")}`;

    document.getElementById("product-description").textContent =
      product.description;

    document.getElementById("product-category").textContent = product.category;

    // Update browser tab title
    document.title = `${product.name} - The Cool Store`;

    // Add product to cart
    const addButton = document.getElementById("add-to-cart");

    addButton.addEventListener("click", function () {
      const quantity = Number(document.getElementById("quantity").value);

      addToCart(product.id, quantity);
    });
  } catch (error) {
    console.error("Error:", error);

    document.getElementById("product-error").textContent =
      "Product not found or could not be loaded.";
  }
}

loadProductDetails();
