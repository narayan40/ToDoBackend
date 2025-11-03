
import { User } from "../users/user.type.js";




export type Credentials = Pick<User, "email" | "password">