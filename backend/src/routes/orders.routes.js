import { Router } from "express";

export const ordersRouter = Router();

// TODO (Student B — Orders & Dashboard):
// GET  /                current orders list (support ?status= filter)
// GET  /:id              single order detail with its OrderItems + MenuItem info
// PUT  /:id/status        update order status ({ status: "pending"|"preparing"|"out_for_delivery"|"delivered"|"cancelled" })
// GET  /stats/dashboard   today's order count, today's revenue, top 5 selling items
// Protect all routes with requireAuth from ../middleware/auth.middleware.js
