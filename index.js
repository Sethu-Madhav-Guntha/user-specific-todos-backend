import express from "express";
import dotenv from "dotenv";

import connectDB from "./src/config/db.js";
import userRouter from "./src/routes/user.route.js";

const app = express();
dotenv.config();
const PORT = process.env.PORT;
connectDB();
app.use(express.json());
app.use("/users", userRouter);

app.listen(PORT, () => {
    console.log(`App is Listening at Port: ${PORT}`);
});
