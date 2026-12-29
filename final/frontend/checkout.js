const checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Get input values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  // Get error elements
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const phoneError = document.getElementById("phone-error");
  const addressError = document.getElementById("address-error");
  const orderMessage = document.getElementById("order-message");

  // Clear previous messages
  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  addressError.textContent = "";
  orderMessage.textContent = "";

  // Check whether cart has products
  const cart = getCart();

  if (cart.length === 0) {
    orderMessage.textContent =
      "Your cart is empty. Please add products before checkout.";
    orderMessage.className = "text-danger mt-3 fw-bold";
    return;
  }

  let isValid = true;

  // Name validation
  if (name.length < 3) {
    nameError.textContent = "Name must contain at least 3 characters.";
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  // Pakistani phone number validation
  const phonePattern = /^(03\d{9}|\+923\d{9}|923\d{9})$/;

  if (!phonePattern.test(phone)) {
    phoneError.textContent = "Enter a valid Pakistani phone number.";
    isValid = false;
  }

  // Address validation
  if (address.length < 10) {
    addressError.textContent = "Please enter a complete delivery address.";
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  // Check login token
  const token = localStorage.getItem("token");

  if (!token) {
    orderMessage.innerHTML = `
            Please login before placing your order.
            <a href="login.html?next=checkout.html">Login here</a>
        `;
    orderMessage.className = "text-danger mt-3 fw-bold";
    return;
  }

  // Disable button while placing order
  const submitButton = checkoutForm.querySelector('button[type="submit"]');

  submitButton.disabled = true;
  submitButton.textContent = "Placing Order...";

  try {
    // Send order to backend
    const response = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        items: cart,
        deliveryDetails: {
          name,
          email,
          phone,
          address,
        },
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("name");
      }

      throw new Error(result.message || "Could not place order");
    }

    // Clear cart only after successful order creation
    saveCart([]);
    updateCartCount();

    // Display successful order message
    orderMessage.innerHTML = `
            <h4>Order placed successfully!</h4>
            <p>Thank you for shopping with The Cool Store.</p>
            <p>Order ID: ${result.order._id}</p>
            <a href="index.html" class="btn add-btn mt-2">
                Continue Shopping
            </a>
        `;

    orderMessage.className = "text-success mt-3 fw-bold";

    // Hide checkout form
    checkoutForm.style.display = "none";
  } catch (error) {
    orderMessage.textContent = error.message;
    orderMessage.className = "text-danger mt-3 fw-bold";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Place Order";
  }
});
