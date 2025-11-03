import { InferAttributes, InferCreationAttributes, Model } from "sequelize";
import { Task } from "../tasks/task.type.js";
import { Tag } from "../tags/tag.type.js";


export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  declare id: string;
  declare name: string;
  declare email: string;
  declare password: string;
  declare role: 'admin' | 'user';
  declare tasks?: Task[];
  declare tags?: Tag[];
}

// sample user data{
//     "name":"narayan",
//     "email":"nm@gmail.com",
//     "password":"Abhishek",
//     "role":"user"
// }