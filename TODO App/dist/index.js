import { config } from "dotenv";
config();
//dont  need paranthesis since one parameter
import("./src/app.js").then(m => m.startServer());
