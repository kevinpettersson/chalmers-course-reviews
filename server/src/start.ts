import express from "express";
import { taskRouter } from "./router/task";
import { userRouter } from "./router/user.router";
import { courseRouter } from "./router/course.router";

export const app = express();

app.use(express.json());
app.use("/task", taskRouter);


//Entry to User router and authentication 
app.use("/auth", userRouter);

//Entry to Course router
app.use("/course", courseRouter);
