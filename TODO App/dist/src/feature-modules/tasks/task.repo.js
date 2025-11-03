import { Task } from "./task.type.js";
import taskSchema from "./task.schema.js";
import Tag from "../tags/tag.schema.js";
const registerTask = async (task) => {
    try {
        const result = await taskSchema.create(task);
        return result;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
const findTask = async (id) => {
    try {
        return await Task.findOne({
            where: { id },
            include: [
                {
                    model: Tag,
                    as: "tag",
                },
            ],
        });
    }
    catch (error) {
        throw error;
    }
};
const updateTask = async (task) => {
    try {
        const result = await taskSchema.update(task, {
            where: {
                id: task.id
            }
        });
        return result;
    }
    catch (err) {
        console.log(err);
        throw err;
    }
};
//dont use destroy for deleting from database
const deleteTask = async (id) => {
    try {
        const result = await taskSchema.destroy({
            where: {
                id: id
            }
        });
        return result;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
export default {
    registerTask,
    updateTask,
    deleteTask,
    findTask
};
