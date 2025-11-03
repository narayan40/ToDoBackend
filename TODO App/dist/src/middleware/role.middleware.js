import { MIDDLEWARE_RESPONSE } from "./middleware.response.js";
export const requireAdmin = (req, res, next) => {
    const user = req.user;
    console.log("User in requireAdmin:", user);
    //so here if i do not use any typescript complains that user does not exist on req by adding any i am telling ts to stop enforcing type check on req I know what i am doing thus i can add user to the request
    if (!req.user || req.user.role !== "admin") {
        return res.send(MIDDLEWARE_RESPONSE.ACCESS_DENIED);
    }
    next();
};
