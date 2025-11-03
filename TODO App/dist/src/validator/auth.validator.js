import * as z from "zod";
const register = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email(),
    password: z.string(),
    role: z.enum(["user", "admin"])
});
const login = z.object({
    email: z.string(),
    password: z.string()
}).strict();
export default {
    register,
    login
};
