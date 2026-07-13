import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    try {
        // Get token from cookie
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Not authorized. No token provided.",
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user info to request
        req.user = decoded;

        // Continue to route
        next();
    } catch (err) {
        return res.status(401).json({
            message: "Not authorized. Invalid token.",
        });
    }
};
