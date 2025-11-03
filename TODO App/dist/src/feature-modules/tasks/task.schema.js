import { Task } from "./task.type.js";
import { sequelize } from "../../connections/db.connection.js";
import { DataTypes } from "sequelize";
Task.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    deadline: {
        type: DataTypes.DATE,
        allowNull: false
    },
    priority: {
        type: DataTypes.ENUM("High", "Medium", "Low"),
        allowNull: false
    },
    state: {
        type: DataTypes.ENUM("Todo", "In-progress", "On-hold", "Completed"),
        defaultValue: "Todo", allowNull: false
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    tagId: {
        type: DataTypes.UUID,
        allowNull: true
    },
}, {
    sequelize, modelName: "Task", tableName: "tasks", timestamps: true,
    paranoid: true,
    deletedAt: 'destroyTime'
});
export default Task;
