import "../js/vendor.js";
import { api } from "../js/api.js";

// Worked example — this calls POST /api/auth/login, which Student A implements on the backend.
document.querySelector("#login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = new FormData(e.target);
  const errorEl = document.querySelector("#login-error");
  errorEl.textContent = "";

  try {
    const { token } = await api.post("/auth/login", {
      email: form.get("email"),
      password: form.get("password"),
    });
    localStorage.setItem("token", token);
    window.location.href = "./dashboard.html";
  } catch (err) {
    errorEl.textContent = err.message;
  }
});
