import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./src/config/db.js";
import userRouter from "./src/routes/user.route.js";
import todoRouter from "./src/routes/todo.route.js";
import { fetchUserDetails, isUserAuthenticated } from "./src/middleware/auth.js";

const app = express();
dotenv.config();
const PORT = process.env.PORT;
connectDB();
app.use(cors());
app.use(express.json());
app.use("/users", userRouter);
app.use("/todos", [isUserAuthenticated, fetchUserDetails], todoRouter)

app.listen(PORT, () => {
    console.log(`App is Listening at Port: ${PORT}`);
});
