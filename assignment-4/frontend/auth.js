const API_URL = "http://localhost:5000/api/auth";

// Registration
const registerForm = document.getElementById("register-form");

if (registerForm) {
  registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const message = document.getElementById("auth-message");
    const button = registerForm.querySelector('button[type="submit"]');

    message.textContent = "";

    if (name.length < 3) {
      message.textContent = "Name must contain at least 3 characters.";
      message.className = "text-danger mb-3";
      return;
    }

    if (password.length < 6) {
      message.textContent = "Password must be at least 6 characters.";
      message.className = "text-danger mb-3";
      return;
    }

    if (password !== confirmPassword) {
      message.textContent = "Passwords do not match.";
      message.className = "text-danger mb-3";
      return;
    }

    button.disabled = true;
    button.textContent = "Registering...";

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Registration failed.");
      }

      message.textContent = "Registration successful! Redirecting to login...";
      message.className = "text-success mb-3";

      setTimeout(() => {
        window.location.href = "login.html?registered=true";
      }, 1200);
    } catch (error) {
      message.textContent = error.message;
      message.className = "text-danger mb-3";
    } finally {
      button.disabled = false;
      button.textContent = "Register";
    }
  });
}

// Login
const loginForm = document.getElementById("login-form");

if (loginForm) {
  const message = document.getElementById("auth-message");

  const params = new URLSearchParams(window.location.search);

  if (params.get("registered") === "true") {
    message.textContent = "Account created successfully. Please login.";
    message.className = "text-success mb-3";
  }

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const button = loginForm.querySelector('button[type="submit"]');

    message.textContent = "";

    button.disabled = true;
    button.textContent = "Logging in...";

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed.");
      }

      // Save authentication information
      localStorage.setItem("token", result.token);
      localStorage.setItem("name", result.name);

      message.textContent = "Login successful!";
      message.className = "text-success mb-3";

      // Redirect to the requested page
      const nextPage = params.get("next");

      const allowedPages = ["checkout.html", "index.html"];

      const destination = allowedPages.includes(nextPage)
        ? nextPage
        : "index.html";

      window.location.href = destination;
    } catch (error) {
      message.textContent = error.message;
      message.className = "text-danger mb-3";
    } finally {
      button.disabled = false;
      button.textContent = "Login";
    }
  });
}
