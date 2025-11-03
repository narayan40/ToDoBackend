import { Router } from "express";
import adminService from "./admin.service.js";
import { ResponseHandler } from "../../utility/response.handler.js";
const adminRouter = Router();
//Gets all user with task and tag for admin
adminRouter.get("/", async (req, res, next) => {
    // try {
    //   const users = await User.findAll({
    //     include: [
    //       { model: Task, as: "tasks", include: [{ model: Tag, as: "tag", attributes: ["id", "name"] }] },
    //       { model: Tag, as: "tags" }
    //     ],
    //   });
    //   const result = users.map(user => {
    //     //Logic for deadline passed
    //     const tasksWithFlag = (user.tasks || []).map(task => {
    //       const isDeadlinePassed =
    //         ["Todo", "In-progress", "On-hold"].includes(task.state) &&
    //         new Date(task.deadline) < new Date();
    //       return {
    //         ...task.toJSON(),
    //         ...(task.state !== "Completed" ? { deadlinePassed: isDeadlinePassed } : {}),
    //       };
    //     });
    //     return {
    //       id: user.id,
    //       name: user.name,
    //       email: user.email,
    //       tasks: tasksWithFlag,
    //       tags: user.tags || [],
    //     };
    //   });
    //   res.json(result);
    // } catch (error) {
    //   console.error(error);
    //   next(error);
    // }
    try {
        const result = await adminService.getAllUsersDetails();
        console.log(result, "result route");
        res.send(new ResponseHandler(result));
    }
    catch (error) {
        next(error);
    }
});
export default adminRouter;
