import express, { Request, Response } from "express";
import { REGISTER_USER_RESULT, UsersService } from "../service/users.service";
import { Message, RegisterBody, UserBody } from "../model/users.interface";
import { LOGIN_USER_RESULT } from "../service/user.enum";
import { IUserService } from "../service/interfaces/IUserService";


const usersService:IUserService = UsersService.getInstance();
export const userRouter = express.Router();


userRouter.post("/register", async (
    req: Request<{}, {}, RegisterBody>,
    res: Response<Message>
) => {
    try {
        const servicRegisterResponse = await usersService.registerUser(req.body);
        //400 Bad Request: The server cannot or will not process the request due to something that is perceived to be a client error
        if (servicRegisterResponse === REGISTER_USER_RESULT.INVALID_EMAIL) {
            res.status(400).send({
                message: "INVALID_EMAIL_FORMAT",
               
            })
        }
        if (servicRegisterResponse === REGISTER_USER_RESULT.INVALID_PASSWORD) {
            res.status(400).send({
                message: "INVALID_PASSWORD_FORMAT",
               
            })
        }
        if (servicRegisterResponse === REGISTER_USER_RESULT.INVALID_NAME) {
            res.status(400).send({
                message: "INVALID_NAME_FORMAT",
              
            })
        }
        //409 Conflict
        if (servicRegisterResponse === REGISTER_USER_RESULT.USER_ALREADY_EXITS) {
            res.status(409).send({
                message: "CREDENTIALS_ARE_TAKEN",
               
            })
        }
        if (typeof servicRegisterResponse === "string" && servicRegisterResponse === "succ") {
            res.status(201).send({
                message: servicRegisterResponse,
               
            })
        }

    } catch (e: any) {
        res.status(500).send({
            message: e.message,

        });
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
            res.status(403).send({
                message: "INVALID_EMAIL_FORMAT",

            })
        }
        if (servicLoginResponse === LOGIN_USER_RESULT.INVALID_PASSWORD) {
            res.status(403).send({
                message: "INVALID_PASSWORD_FORMAT",
            })
        }
        // 404 Not Found In an API, this can also mean that the endpoint is valid but the resource itself does not exist. 
        if (servicLoginResponse === LOGIN_USER_RESULT.NO_SUCH_USER) {
            res.status(401).send({
                message: "LOGIN_FAILED",
            })
        }
        if (typeof servicLoginResponse === "string") {
            res.status(200).send({
                message: "succ",
                token: servicLoginResponse
            })
        }
    }
    catch (e: any) {
        res.status(500).send({
            message: e.message,
        })

    }

}
)


