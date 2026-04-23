// main.js

import { loginUser, registerUser } from "./auth.js";

// LOGIN FORM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const data = await loginUser(email, password);

      console.log("LOGIN SUCCESS:", data);

      alert("Login successful!");

      // redirect
      window.location.href = "dashboard.html";

    } catch (err) {
      alert(err.message);
    }
  });
}

// REGISTER FORM
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const data = await registerUser(name, email, password);

      console.log("REGISTER SUCCESS:", data);

      alert("Registered successfully!");

      window.location.href = "login.html";

    } catch (err) {
      alert(err.message);
    }
  });
}

document.getElementById("logoutbtn").addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "index.html";
});