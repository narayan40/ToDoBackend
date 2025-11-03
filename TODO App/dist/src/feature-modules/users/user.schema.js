import { DataTypes } from "sequelize";
import { User } from "./user.type.js";
import { sequelize } from "../../connections/db.connection.js";
User.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM("user", "admin"),
        allowNull: false,
        defaultValue: "user",
    }
}, {
    sequelize,
    tableName: "users",
    timestamps: true,
    paranoid: true,
    deletedAt: "destroyTime"
});
export default User;
