
import authRouter from "../feature-modules/auth/auth.route.js";
import tagRouter from "../feature-modules/tags/tag.route.js";
import taskRouter from "../feature-modules/tasks/task.route.js";
import userRouter from "../feature-modules/users/user.route.js";
import { Route, Routes } from "./routes.type.js"
//here i register routes and their endpoint 

export const routes: Routes = [

  new Route("/auth", authRouter),
  new Route("/user", userRouter),
  new Route("/task", taskRouter),
  new Route("/tag", tagRouter)
];