import userService from "../users/user.service.js";
import { User } from "../users/user.type.js";
import bcrypt, { hash, compare } from "bcryptjs";
import { Credentials } from "./auth.type.js";
import { AUTH_RESPONSE } from "./auth.response.js";
import JWT from "jsonwebtoken";
const registerUser = async (user: User) => {
  try {
    user.password = await hash(user.password, 7);
//ask sir that agr user already exist krta h to uske liye dekhne ka 
    const result = await userService.registerUser(user);
 //register me result fail nhi hoga
    return result;

  } catch (error) {
    throw error;
  }
};

const login = async (user: Credentials) => {
  try {
    const foundUser = await userService.findUser({ email: user.email });
    if (!foundUser) {
      throw AUTH_RESPONSE.INVALID_CREDENTIALS;//invalid credentials ka bhejna h
    }

    const { id, password, role } = foundUser;

    const didPasswordMatch = await compare(user.password, password);
    if (!didPasswordMatch) {
      throw AUTH_RESPONSE.INVALID_PASSWORD;
    }
    
    // Sign token with object payload
    const token = JWT.sign({ id, role }, process.env.JWT_SECRET || "", { expiresIn: "1h" });

    return token;

  } catch (error) {
    throw error;
  }
};


export default {
  registerUser,
  login
}