import "../js/vendor.js";
import { requireAuthOrRedirect, logout } from "../js/auth.js";

requireAuthOrRedirect();
document.querySelector("#logout-link").addEventListener("click", logout);

// TODO (Student B — Orders & Dashboard):
// - Fetch GET /api/orders and render rows into #order-table tbody
// - Add a status <select> per row wired to PUT /api/orders/:id/status
// - Add a filter control for status (?status=)
