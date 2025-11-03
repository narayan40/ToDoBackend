import { Router, Request, Response, NextFunction } from "express";
import taskService from "./task.service.js";
import { ResponseHandler } from "../../utility/response.handler.js";
import taskValidator from "../../validator/task.validator.js";
import { body, params, query } from "../../utility/validatorMiddleware.js";
const taskRouter = Router();

// Gets the task by id,getting the id from params
taskRouter.post("/:id", async (req, res, next) => {
  try {

    const taskId = req.params.id as string;
    const result = await taskService.findTask(taskId);

    res.send(new ResponseHandler(result));
  } catch (error) {
    next(error);
  }
});

// For creating new task
taskRouter.post("/",body(taskValidator.taskPost), async (req, res, next) => {
  try {
    
    const user = (req as any).user;
    const taskData = { ...req.body, userId: user.id }; // attaching userid since it was attached from the tokenverify middleware
    const result = await taskService.registerTask(taskData);
    res.send(new ResponseHandler(result));
  } catch (error) {
    next(error);
  }
});

// For updating a task

taskRouter.patch("/",body(taskValidator.taskPatch), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = (req as any).user;
    const taskData = { ...req.body, userId: user.id };
    const result = await taskService.updateTask(taskData);
     
    res.send(new ResponseHandler(result));
  } catch (error) {
    next(error);
  }
});

// deleting task
taskRouter.delete("/:id",params(taskValidator.taskDelete),async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log("flow reached here.");
    const taskId = req.params.id as string; // single input: id
    const result = await taskService.deleteTask(taskId);
    res.send(new ResponseHandler(result));
  } catch (error) {
    next(error);
  }
});

export default taskRouter;
