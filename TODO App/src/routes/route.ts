import { Application, json, NextFunction, Request, Response } from "express";
import { routes } from "./route.data.js";
import { ResponseHandler } from "../utility/response.handler.js";
import { verifyToken } from "../middleware/auth.middleware.js";


export const registerRoutes = (app: Application) => {
  app.use(json());
  app.use(verifyToken);

  for (const { path, route } of routes) {
    app.use(path, route);
  }

  app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      return next(err);
    }
    res.status(500).send(new ResponseHandler(null, err));
  });

}