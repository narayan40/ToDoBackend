import { json } from "express";
import { routes } from "./route.data.js";
import { ResponseHandler } from "../utility/response.handler.js";
import { verifyToken } from "../middleware/auth.middleware.js";
export const registerRoutes = (app) => {
    app.use(json());
    app.use(verifyToken);
    for (const { path, route } of routes) {
        app.use(path, route);
    }
    app.use((err, req, res, next) => {
        if (res.headersSent) {
            return next(err);
        }
        res.status(500).send(new ResponseHandler(null, err));
    });
};
