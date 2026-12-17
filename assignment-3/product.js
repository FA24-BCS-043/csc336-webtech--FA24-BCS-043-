async function loadProductDetails() {
  try {
    // Fetch product data
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Could not load products");
    }

    const products = await response.json();

    // Get product ID from URL
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    // Find the selected product
    const product = products.find((item) => item.id === productId);

    // Handle invalid product ID
    if (!product) {
      document.getElementById("product-error").textContent =
        "Product not found.";
      return;
    }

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
  }
}

loadProductDetails();
