import { Router } from "express";
import tagService from "./tag.service.js";
import { ResponseHandler } from "../../utility/response.handler.js";
import tagValidator from "../../validator/tag.validator.js";
import { body } from "../../utility/validatorMiddleware.js";
const tagRouter = Router();
// Create a tag
tagRouter.post("/", body(tagValidator), async (req, res, next) => {
    try {
        const { name } = req.body;
        const user = req.user;
        const taskData = { name, userId: user.id };
        const tag = await tagService.registerTag(taskData);
        res.send(new ResponseHandler(tag));
    }
    catch (err) {
        console.log(err);
        next(err);
    }
});
// Gets all tag for logged in user
tagRouter.get("/", async (req, res, next) => {
    try {
        const userId = req.user.id;
        const tags = await tagService.getTags(userId);
        res.send(new ResponseHandler(tags));
    }
    catch (err) {
        next(err);
    }
});
export default tagRouter;
