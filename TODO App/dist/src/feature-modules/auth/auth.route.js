import { Router } from "express";
import authService from "./auth.service.js";
import { ResponseHandler } from "../../utility/response.handler.js";
import authValidator from "../../validator/auth.validator.js";
import { body } from "../../utility/validatorMiddleware.js";
const authRouter = Router();
//jo bhi error database se arise honge wo catch block me catch ho jaenge so i only need to think about the errors that the client can make and handle those ok.Like agr client ne kch glt dala to different type ka error hoga and use hme handle krna hoga ar agr user ne koi error kri h to wo hme khud handle krni hogi
authRouter.post("/register", body(authValidator.register), async (req, res, next) => {
    try {
        console.log("route1");
        const result = await authService.registerUser(req.body);
        res.send(new ResponseHandler(result));
    }
    catch (error) {
        next(error);
    }
});
authRouter.post("/login", body(authValidator.login), async (req, res, next) => {
    try {
        const result = await authService.login(req.body);
        res.send(res.send(new ResponseHandler(result)));
    }
    catch (error) {
        next(error);
    }
});
export default authRouter;
