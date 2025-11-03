import express from "express";
import { connectToDB } from "./connections/db.connection.js";
import { registerRoutes } from "./routes/route.js";
import { setAssociations } from "./associations.js";
//server starting logic
export const startServer = async () => {
    //for async try catch should be there
    try {
        const app = express();
        registerRoutes(app);
        await connectToDB();
        setAssociations();
        const { PORT } = process.env;
        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });
    }
    catch (error) {
        process.exit(1); //if the server does not start it will exit
    }
};
