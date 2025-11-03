import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { MIDDLEWARE_RESPONSE } from "./middleware.response.js";
import { EXCLUDED_ROUTES } from "../utility/constants.js";


export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  if (EXCLUDED_ROUTES.includes(req.path)) {
    return next();
  }

  const token = req.headers["token"] as string;
  if (!token) {
    return res.send(MIDDLEWARE_RESPONSE.TOKEN_MISSING);
  }

  try {
    //if i put wrong token jwt.verify will throw error and it will be catched by the catch block
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "") as any;

    (req as any).user = decoded; // here i attach user info to req
    next();
  } catch (err) {
    next(err);
  }
};
