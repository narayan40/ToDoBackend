import { Router } from "express";
import { requireAdmin } from "../../middleware/role.middleware.js";
import userService from "./user.service.js";
import { ResponseHandler } from "../../utility/response.handler.js";
import { query } from "../../utility/validatorMiddleware.js";


const userRouter = Router();
//this is to fetch all the data from the backend which only admin can do
userRouter.get("/", requireAdmin, async (req, res, next) => {
  try {
    const result = await userService.getAllUsersDetails();
    console.log("flow reached here");
    res.send(new ResponseHandler(result));
  } catch (error) {
    console.log(error);
    throw error;
  }
})

//this is to fetch only all data related to a specific user
userRouter.get("/userDetails", async (req, res, next) => {
  try {
    const userId = (req as any).user.id;
    const result = await userService.getUserDetails(userId);
    res.send(new ResponseHandler(result));
  } catch (error) {
    // console.log("Error in /user/:id");
    next(error);
  }
});
export default userRouter;