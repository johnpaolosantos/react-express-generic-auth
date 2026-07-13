import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
};

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });
};

export const register = async (req, res) => {
    try {
        const { first_name, last_name, email, password } = req.body;

        // Validate required fields
        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({
                message: "Please provide all required fields.",
            });
        }

        // Check if email already exists
        const existingUser = userModel.findByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists.",
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const result = userModel.createUser({
            first_name,
            last_name,
            email,
            password: hashedPassword,
        });

        const token = generateToken(result.lastInsertRowid);

        res.cookie("token", token, cookieOptions);

        res.status(201).json({
            id: result.lastInsertRowid,
            first_name,
            last_name,
            email,
            token,
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};
export const getUsers = (req, res) => {
    const users = userModel.getAllUsers();

    res.json(users);
};

export const me = (req, res) => {
    try {
        const user = userModel.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please provide email and password.",
            });
        }

        const user = userModel.findByEmail(email);

        if (!user) {
            return res.status(400).json({
                message: "Invalid credentials.",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials.",
            });
        }

        const token = generateToken(user.id);

        res.cookie("token", token, cookieOptions);

        res.status(200).json({
            user: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
            },
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

export const logout = (req, res) => {
    try {
        res.clearCookie("token", cookieOptions);

        res.status(200).json({
            message: "Logout successfully.",
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};
