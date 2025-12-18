const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = (req, res, next) => {
    try {
        // 1. Extract token
        const authHeader = req.header("Authorization") || req.header("authorization");
        const token = req.body && req.body.token
            || (req.cookies && req.cookies.token)
            || (authHeader && (authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader));

        // 2. Validate the token
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication token not provided",
            });
        }

        // 3. Verify the token
        try {
            const payload = jwt.verify(token, process.env.JWT_SECRET);
            req.user = payload; // This req.user will be used in authenticated routes.
            return next();
        } catch (error) {
            console.log("Token verification failed:", error && error.message ? error.message : error);
            return res.status(401).json({
                success: false,
                message: "Invalid or expired authentication token",
            });
        }
    } catch (error) {
        console.log("Error occurred while validating the token:", error);
        return res.status(500).json({
            success: false,
            message: "Error occurred while validating the token",
        });
    }
};
