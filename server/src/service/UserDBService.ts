import { UserModel } from "../db/user.db";
import { RegisterBody, UserBody } from "../model/users.interface";
import { IUserService } from "./interfaces/IUserService";
import { REGISTER_USER_RESULT, LOGIN_USER_RESULT } from "./user.enum";

export class UserDBService implements IUserService {
    getNameByEmail(email: string): string {
        throw new Error("Method not implemented.");
    }
    async registerUser(registerBody: RegisterBody): Promise<REGISTER_USER_RESULT | string> {
          try {
            await UserModel.create({
                email: registerBody.email,
                password_hash: registerBody.password,
                name: registerBody.name
            });
            return "succ"; 
        } catch (error) {
            return REGISTER_USER_RESULT.DB_UNABLE_TO_REGISTER
        }
}
    loginUser(userBody: UserBody): Promise<LOGIN_USER_RESULT | string> {
        throw new Error("Method not implemented.");
    }
    getAllUsers(): RegisterBody[] {
        throw new Error("Method not implemented.");
    }
   
}