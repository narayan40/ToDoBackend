import { NextFunction, Response, Request } from "express";
import { ZodObject } from "zod";

const validator = (part: "body" | "query" | "params") => (schema: ZodObject) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log("reached validator");
      schema.parse(req[part]);
      next();

    } catch (error) {
      console.log(error);
      next(error);
    }

    // 
  }
}

export const body = validator("body");
export const query = validator("query");
export const params = validator("params");