import express, { Request, Response } from "express";
import { REGISTER_USER_RESULT } from "../service/user.enum";
import { Message, RegisterBody, UserBody } from "../model/users.interface";
import { LOGIN_USER_RESULT } from "../service/user.enum";
import { IUserService } from "../service/interfaces/IUserService";
import { UserDBService } from "../service/UserDBService";
import { getUserIdFromToken } from "../service/auth.service";

// Singleton instance of the user service used for all user-related operations
const usersService: IUserService = UserDBService.getInstance();

// Express router for user-related endpoints (register, login)
export const userRouter = express.Router();


/**
 * POST /register
 * Registers a new user with the provided credentials.
 * Returns 201 on success, 400 for invalid input, 409 if credentials are already taken,
 * or 500 on an unexpected server error.
 */
userRouter.post("/register", async (
    req: Request<{}, {}, RegisterBody>,
    res: Response<Message>
) => {
    try {
        const servicRegisterResponse = await usersService.registerUser(req.body);

        // 400 Bad Request: missing or malformed fields in the request body
        if (servicRegisterResponse === REGISTER_USER_RESULT.INVALID_INPUT) {
            res.status(400).send({
                message: "INVALID_INPUT",
            })
        }

        // 409 Conflict: username or email is already registered
        if (servicRegisterResponse === REGISTER_USER_RESULT.DB_UNABLE_TO_REGISTER) {
            res.status(409).send({
                message: "CREDENTIALS_ARE_TAKEN",

            })
        }

        // 201 Created: user was successfully registered
        if (servicRegisterResponse == REGISTER_USER_RESULT.SUCC) {
            res.status(201).send({
                message: "succ",

            })
        }

    } catch (e: any) {
        // 500 Internal Server Error: unexpected failure during registration
        res.status(500).send({
            message: e.message,

        });
    }
}
)

/**
 * POST /login
 * Authenticates a user with the provided credentials.
 * Returns 200 with a JWT token on success, 403 for invalid input,
 * 401 if the user does not exist or credentials are wrong,
 * 500 on a database failure or unexpected error.
 */
userRouter.post("/login", async (
    req: Request<{}, {}, UserBody>,
    res: Response<Message>
) => {
    try {
        const servicLoginResponse = await usersService.loginUser(req.body);

        // 403 Forbidden: request body is missing required fields
        if (servicLoginResponse === LOGIN_USER_RESULT.INVALID_INPUT) {
            res.status(403).send({
                message: "INVALID_INPUT",
            })
        }

        // 401 Unauthorized: no account found matching the provided credentials
        if (servicLoginResponse === LOGIN_USER_RESULT.NO_SUCH_USER) {
            res.status(401).send({
                message: "LOGIN_FAILED",
            })
        }

        // 500 Internal Server Error: database query failed
        if (servicLoginResponse === LOGIN_USER_RESULT.DB_FAIL) {
            res.status(500).send({
                message: "DB_FAIL",
            })
        }

        // 200 OK: login successful — return the JWT token and the decoded user ID
        if (typeof servicLoginResponse === "string") {
            res.status(200).send({
                message: "succ",
                id: getUserIdFromToken(servicLoginResponse),
                token: servicLoginResponse
            })
        }
        
    }
    catch (e: any) {
        // 500 Internal Server Error: unexpected failure during login
        res.status(500).send({
            message: e.message,
        })

    }

}
)


