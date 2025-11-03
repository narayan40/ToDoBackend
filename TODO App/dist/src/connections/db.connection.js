import { Sequelize } from "sequelize";
export const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    dialect: "postgres"
});
export const connectToDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("Connected to db successfully");
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
