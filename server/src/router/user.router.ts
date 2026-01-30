import express, { Request, Response } from "express";
import { UsersService } from "../service/users.service";
import { Message, RegisterBody, UserBody } from "../model/users.interface";
import { generateToken } from "../service/auth.service";
import { authenticateToken } from "../service/auth.service";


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
        res.status(401).send({ content: e.message });
    }
}
)


userRouter.post("/login", async (
    req: Request<{}, {}, UserBody>,
    res: Response<Message>
) => {
    try {
        const token = await usersService.loginUser(req.body);
        res.status(200).send({content:token});

    } catch (e: any) {
        res.status(401).send({ content: e.message });
    }
}
)


