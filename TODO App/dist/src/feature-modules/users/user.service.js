import userRepo from "./user.repo.js";
import { USER_RESPONSE } from "./user.reponse.js";
import { PROGRESS_ARRAY } from "../../utility/constants.js";
const registerUser = async (user) => {
    try {
        const result = await userRepo.registerUser(user);
        return USER_RESPONSE.USER_CREATED;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
const findUser = async (user) => {
    try {
        const result = await userRepo.findUser(user);
        if (!result) {
            throw USER_RESPONSE.USER_NOT_FOUND;
        }
        return result;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
const getAllUsersDetails = async () => {
    try {
        const users = await userRepo.getAllUsersDetails();
        // console.log(users,"service end");
        const result = users.map(user => {
            //Logic for deadline passed
            const tasksWithFlag = (user.tasks || []).map(task => {
                const isDeadlinePassed = PROGRESS_ARRAY.includes(task.state) &&
                    new Date(task.deadline) < new Date();
                const data = {
                    ...task.toJSON(),
                    ...(task.state !== "Completed" ? { deadlinePassed: isDeadlinePassed } : {}),
                };
                // console.log(result,"service task with flag");
                return data;
            });
            // console.log(tasksWithFlag,"flag");
            const response = {
                id: user.id,
                name: user.name,
                email: user.email,
                tasks: tasksWithFlag,
                tags: user.tags || [],
            };
            //  console.log(response, "service response");
            return response;
        });
        // console.log(result,"result");
        return result;
        //try
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
const getUserDetails = async (id) => {
    try {
        const result = await userRepo.getUserDetails(id);
        if (!result) {
            throw USER_RESPONSE.USER_NOT_FOUND;
        }
        return result;
    }
    catch (error) {
        console.error("Error in getUserDetails service:", error);
        throw error;
    }
};
export default {
    getUserDetails,
    registerUser,
    findUser,
    getAllUsersDetails
};
