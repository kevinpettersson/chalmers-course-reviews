import { UserModel } from "../db/user.db";
import { RegisterBody, UserBody } from "../model/users.interface";
import { IUserService } from "./interfaces/IUserService";
import { REGISTER_USER_RESULT, LOGIN_USER_RESULT } from "./user.enum";

export class UserDBService implements IUserService {
    async getNameByEmail(email: string): Promise<string> {
        const user = await UserModel.findOne({where: {email: email}})
        return user?.name ?? ""
    }
    async registerUser(registerBody: RegisterBody): Promise<REGISTER_USER_RESULT> {
          try {
            await UserModel.create({
                email: registerBody.email,
                password_hash: registerBody.password,
                name: registerBody.name
            });
            return REGISTER_USER_RESULT.SUCC; 
        } catch (error) {
            return REGISTER_USER_RESULT.DB_UNABLE_TO_REGISTER
        }
}
    async loginUser(userBody: UserBody): Promise<LOGIN_USER_RESULT | string> {
        const { email, password, } = userBody
        const user = await UserModel.findOne({where: {email: email}})
        if(!user){
            return LOGIN_USER_RESULT.NO_SUCH_USER
        }
        if (password!= user.password_hash ) {
            return LOGIN_USER_RESULT.INVALID_PASSWORD
        }
        return LOGIN_USER_RESULT.DB_SUCC

    }
    async getAllUsers(): Promise<RegisterBody[]> {
         const users = await UserModel.findAll();
    return users.map(user => ({
        email: user.email,
        password: user.password_hash,
        name: user.name
    }));
    }
   
}