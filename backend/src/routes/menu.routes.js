import { Router } from "express";
import { prisma } from "../lib/prisma.js";

export const menuRouter = Router();

// Worked example — copy this pattern for the routes below.
menuRouter.get("/categories", async (req, res) => {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  res.json(categories);
});

// TODO (Student A — Auth & Menu Management):
// POST   /categories          create a category ({ name })
// PUT    /categories/:id      rename a category
// DELETE /categories/:id      delete a category
// GET    /items                list menu items (support ?categoryId= filter)
// POST   /items                create a menu item ({ name, description, price, imageUrl, categoryId })
// PUT    /items/:id            update a menu item (incl. isAvailable toggle)
// DELETE /items/:id            delete a menu item
// Protect all mutating routes with requireAuth from ../middleware/auth.middleware.js
