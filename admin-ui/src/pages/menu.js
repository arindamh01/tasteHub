import "../js/vendor.js";
import { requireAuthOrRedirect, logout } from "../js/auth.js";
import { api } from "../js/api.js";

requireAuthOrRedirect();
document.querySelector("#logout-link").addEventListener("click", logout);

// Worked example — fetches categories from the backend (already implemented there).
async function loadCategories() {
  const categories = await api.get("/menu/categories");
  const list = document.querySelector("#category-list");
  list.innerHTML = categories.length
    ? categories.map((c) => `<li>${c.name}</li>`).join("")
    : "<li>No categories yet</li>";
}

loadCategories();

// TODO (Student A — Auth & Menu Management):
// - Add a form to create/rename/delete categories (POST/PUT/DELETE /api/menu/categories)
// - List menu items in #item-table with name, category, price, availability toggle
// - Add a form to create/edit/delete menu items (POST/PUT/DELETE /api/menu/items)
