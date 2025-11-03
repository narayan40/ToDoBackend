import Tag from "../tags/tag.schema.js";
import Task from "../tasks/task.schema.js";
import User from "../users/user.schema.js";
const getAllUsersDetails = async () => {
    try {
        const users = await User.findAll({
            include: [
                { model: Task, as: "tasks", include: [{ model: Tag, as: "tag", attributes: ["id", "name"] }] },
                { model: Tag, as: "tags" }
            ],
        });
        // console.log(users);
        return users;
    }
    catch (err) {
        console.log(err);
        throw err;
    }
};
export default {
    getAllUsersDetails
};
