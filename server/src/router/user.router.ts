import express, { Request, Response } from "express";
import { LOGIN_USER_RESULT, REGISTER_USER_RESULT, UsersService } from "../service/users.service";
import { Message, RegisterBody, UserBody } from "../model/users.interface";


const usersService = UsersService.getInstance();
export const userRouter = express.Router();


userRouter.post("/register", async (
    req: Request<{}, {}, RegisterBody>,
    res: Response<Message>
) => {
    try {
        const servicRegisterResponse = await usersService.registerUser(req.body);
        //400 Bad Request: The server cannot or will not process the request due to something that is perceived to be a client error
        if (servicRegisterResponse === REGISTER_USER_RESULT.INVALID_EMAIL) {
            res.status(400).send({ content: "bad email" })
        }
        if (servicRegisterResponse === REGISTER_USER_RESULT.INVALID_PASSWORD) {
            res.status(400).send({ content: "bad password" })
        }
        if (servicRegisterResponse === REGISTER_USER_RESULT.INVALID_NAME) {
            res.status(400).send({ content: "bad email" })
        }
        //409 Conflict
        if (servicRegisterResponse === REGISTER_USER_RESULT.USER_ALREADY_EXITS) {
            res.status(409).send({ content: "email is taken" })
        }
        if (typeof servicRegisterResponse === "string") {
            res.status(201).send({ content: servicRegisterResponse })
        }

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
        const servicLoginResponse = await usersService.loginUser(req.body);
        //400 Bad Request: The server cannot or will not process the request due to something that is perceived to be a client error
        if (servicLoginResponse === LOGIN_USER_RESULT.INVALID_EMAIL) {
            res.status(403).send({ content: "bad email" })
        }
        if (servicLoginResponse === LOGIN_USER_RESULT.INVALID_PASSWORD) {
            res.status(403).send({ content: "bad password" })
        }
        // 404 Not Found In an API, this can also mean that the endpoint is valid but the resource itself does not exist. 
        if (servicLoginResponse === LOGIN_USER_RESULT.NO_SUCH_USER) {
            res.status(401).send({ content: "Try again" })
        }
        if (typeof servicLoginResponse === "string") {
            res.status(200).send({ content: servicLoginResponse })
        }
    }
    catch (e: any) {
        res.status(500).send({ content: e.message })

    }

}
)


