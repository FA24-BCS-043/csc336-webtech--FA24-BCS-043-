async function loadProducts() {
  try {
    const response = await fetch("http://localhost:5000/api/products");

    if (!response.ok) {
      throw new Error("Could not load products");
    }

    const products = await response.json();

    const productList = document.getElementById("product-list");

    productList.innerHTML = products
      .map(
        (product) => `
                    <div class="col-6 col-md-4 col-lg-3">
                        <div class="card product-card h-100">
                            <a href="product.html?id=${product.id}">
                                <img
                                    src="${product.image}"
                                    class="card-img-top"
                                    alt="${product.name}"
                                >
                            </a>

                            <div class="card-body">
                                <h5 class="card-title">
                                    <a
                                        href="product.html?id=${product.id}"
                                        class="text-decoration-none text-dark"
                                    >
                                        ${product.name}
                                    </a>
                                </h5>

                                <p class="price">
                                    Rs. ${product.price.toLocaleString("en-PK")}
                                </p>

                                <button
                                    class="btn add-btn"
                                    data-id="${product.id}"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                `,
      )
      .join("");

    // Add click events to Add to Cart buttons
    const addButtons = document.querySelectorAll(".add-btn");

    addButtons.forEach((button) => {
      button.addEventListener("click", function () {
        const productId = Number(this.dataset.id);
        addToCart(productId);
      });
    });
  } catch (error) {
    console.error("Error:", error);
  }
}

loadProducts();
