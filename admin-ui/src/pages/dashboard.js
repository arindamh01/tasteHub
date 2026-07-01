import "../js/vendor.js";
import { requireAuthOrRedirect, logout } from "../js/auth.js";

requireAuthOrRedirect();
document.querySelector("#logout-link").addEventListener("click", logout);

// TODO (Student B — Orders & Dashboard):
// Call GET /api/orders/stats/dashboard and render today's order count,
// today's revenue, and top 5 selling items inside #stats.
