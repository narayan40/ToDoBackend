import jwt from "jsonwebtoken";
const excludedRoutes = ["/user/login", "/user/register", "/admin"];
export const verifyToken = (req, res, next) => {
    if (excludedRoutes.includes(req.path)) {
        return next();
    }
    const token = req.headers["token"];
    if (!token) {
        return res.status(401).json({ message: "Token missing" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "");
        req.user = decoded; // here i attach user info to req
        next();
    }
    catch (err) {
        return res.send({ code: 404, message: "Invalid Token" });
    }
};
