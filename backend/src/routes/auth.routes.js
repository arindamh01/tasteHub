import { Router } from "express";

export const authRouter = Router();

// TODO (Student A — Auth & Menu Management):
// POST /login   ({ email, password }) -> verify against User table with bcrypt,
//               sign a JWT with jsonwebtoken using process.env.JWT_SECRET, return { token, user }
// POST /seed-admin (optional helper, dev only) -> create the first admin User for local testing
