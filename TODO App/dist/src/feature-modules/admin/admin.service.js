import adminRepo from "./admin.repo.js";
const progressArray = ["Todo", "In-progress", "On-hold"];
const getAllUsersDetails = async () => {
    try {
        const users = await adminRepo.getAllUsersDetails();
        // console.log(users,"service end");
        const result = users.map(user => {
            //Logic for deadline passed
            const tasksWithFlag = (user.tasks || []).map(task => {
                const isDeadlinePassed = progressArray.includes(task.state) &&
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
            console.log(response, "service response");
            return response;
        });
        return result;
        //try
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
export default {
    getAllUsersDetails
};
