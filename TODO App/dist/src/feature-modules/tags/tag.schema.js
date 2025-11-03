import { Tag } from "./tag.type.js";
import { sequelize } from "../../connections/db.connection.js";
import { DataTypes } from "sequelize";
Tag.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    userId: {
        type: DataTypes.UUIDV4,
        allowNull: false
    }
}, {
    sequelize,
    modelName: "Tag",
    tableName: "tags",
    timestamps: true,
    paranoid: true,
    deletedAt: "destroyTime"
});
export default Tag;
