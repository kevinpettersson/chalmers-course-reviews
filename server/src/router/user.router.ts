import express, { Request, Response } from "express";
import { UsersService } from "../service/users.service";
import { Message, RegisterBody, UserBody } from "../model/users.interface";



const usersService = UsersService.getInstance();
export const userRouter = express.Router();


userRouter.post("/register", async (
    req: Request<{}, {}, RegisterBody>,
    res: Response<Message>
) => {
    try {
        const user = await usersService.registerUser(req.body);
        res.status(200).send({ content: "succ" });
    } catch (e: any) {
        res.status(500).send({ content: e.message });
    }
}
)


userRouter.post("/login", async (
    req: Request<{}, {}, UserBody>,
    res: Response<Message>
) => {
    try {
        const user = await usersService.loginUser(req.body);
        res.status(200).send({ content: Math.random().toString()});
    } catch (e: any) {
        res.status(500).send({ content: e.message });
    }
}
)

