const token = localStorage.getItem("token");

const loginLink = document.querySelector('a[href="login.html"]');
const registerLink = document.querySelector('a[href="register.html"]');

const logoutLink = document.getElementById("logout-link");

if (token) {
  loginLink.style.display = "none";
  registerLink.style.display = "none";
  logoutLink.style.display = "block";
} else {
  logoutLink.style.display = "none";
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("name");

  alert("You have been logged out successfully.");
  window.location.href = "index.html";
}
