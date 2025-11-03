import User from "./feature-modules/users/user.schema.js";
import Task from "./feature-modules/tasks/task.schema.js";
import Tag from "./feature-modules/tags/tag.schema.js";
export const setAssociations = () => {
    User.hasMany(Task, { foreignKey: "userId", as: "tasks" });
    Task.belongsTo(User, { foreignKey: "userId", as: "user" });
    User.hasMany(Tag, { foreignKey: "userId", as: "tags" });
    Tag.belongsTo(User, { foreignKey: "userId", as: "user" });
    Tag.hasMany(Task, { foreignKey: "tagId", as: "tasks" });
    Task.belongsTo(Tag, { foreignKey: "tagId", as: "tag" });
};
