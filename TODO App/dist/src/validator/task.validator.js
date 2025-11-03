import * as z from "zod";
const taskPost = z.object({
    title: z.string(),
    description: z.string(),
    deadline: z.string().date(),
    priority: z.enum(["High", "Medium", "Low"]),
    state: z.enum(["Todo", "In-progress", "On-hold", "Completed"]),
    userId: z.string().uuid().optional(),
    tagId: z.string().uuid().nullable().optional(),
});
const taskPatch = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    deadline: z.string().date().optional(),
    priority: z.enum(["High", "Medium", "Low"]).optional(),
    state: z.enum(["Todo", "In-progress", "On-hold", "Completed"]).optional(),
    userId: z.string().uuid().optional(),
    tagId: z.string().uuid().nullable().optional(),
});
const taskFetch = z.object({
    id: z.string()
});
const taskDelete = z.object({
    id: z.string()
});
export default {
    taskPatch,
    taskPost,
    taskFetch,
    taskDelete
};
