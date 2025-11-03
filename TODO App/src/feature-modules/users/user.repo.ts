import { User } from "./user.type.js";
import userSchema from "./user.schema.js";
import Task from "../tasks/task.schema.js";
import Tag from "../tags/tag.schema.js";
import { email } from "zod";


const registerUser = async (user: User) => {
  try {
    const result = await userSchema.create(user);
    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }

}

const findUser = async (user: Partial<User>) => {
  try {
    const result = await userSchema.findOne({ where: user });
    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

const getAllUsersDetails = async () => {
  try {
    const users = await User.findAll({
      include: [
        { model: Task, as: "tasks", include: [{ model: Tag, as: "tag", attributes: ["id", "name"] }] },
       
      ],
    });
    // console.log(users);
    return users;
  }
  catch (error) {
    console.log(error);
    throw error;
  }
}


const getUserDetails = async (id: string) => {
  try {
    const result = await User.findOne({
      where: { id },
      include: [
        {
          model: Task,
          as: "tasks",
          include: [
            {
              model: Tag,
              as: "tag",
              attributes: ["id", "name"],
            },
          ],
        },
      
      ],
    });

    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};


export default {
  registerUser,
  findUser,
  getAllUsersDetails,
  getUserDetails
}