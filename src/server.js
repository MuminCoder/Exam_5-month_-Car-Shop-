import dotenv from "dotenv";
dotenv.config();
import path from "path";
import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import { mainRouter } from "./routes/main.routes.js";
import { viewsRouter } from "./routes/views.routes.js";

const app = express();

app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")))
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"))
app.use(cookieParser())

app.use(viewsRouter)

app.use("/api", mainRouter);

async function bootstrap() {
    try {
        await mongoose.connect(process.env.dbUri);
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on ${PORT}-port`));
    } catch(err) {
        console.log("DB connection error", err)
    }
}
bootstrap();