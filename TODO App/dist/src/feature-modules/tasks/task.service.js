import taskRepo from "./task.repo.js";
import { TASK_RESPONSE } from "./task.response.js";
const registerTask = async (task) => {
    try {
        const result = await taskRepo.registerTask(task);
        return result;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
const findTask = async (id) => {
    try {
        const result = await taskRepo.findTask(id);
        if (!result) {
            throw TASK_RESPONSE.TASK_NOT_FOUND;
        }
        return result;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
const updateTask = async (task) => {
    try {
        const [updatedCount] = await taskRepo.updateTask(task); // this returns  whether there were changes  in schema
        if (updatedCount > 0) {
            return TASK_RESPONSE.TASK_UPDATED; // if updated count is greater than 0 then it means rows were updated
        }
        else {
            throw TASK_RESPONSE.TASK_NOT_UPDATED; // if it is not greater than 0 then it means the db is not affected
        }
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
const deleteTask = async (id) => {
    try {
        const result = await taskRepo.deleteTask(id);
        if (!result) {
            throw TASK_RESPONSE.TASK_NOT_DELETED;
        }
        return TASK_RESPONSE.TASK_DELETED;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
export default {
    findTask,
    deleteTask,
    registerTask,
    updateTask
};
