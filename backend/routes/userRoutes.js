import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    register,
    getUsers,
    login,
    logout,
    me,
} from "../controllers/userController.js";

const router = express.Router();
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    maxAge: 30 * 24 * 60 * 60 * 1000, //
};
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/users", protect, getUsers);
router.get("/me", protect, me);

export default router;
