import { RegisterBody, UserBody } from "../../model/users.interface";
import { LOGIN_USER_RESULT, REGISTER_USER_RESULT } from "../user.enum";
export interface IUserService {
    
    getNameByEmail(email:string):string

    registerUser(registerBody: RegisterBody): Promise<REGISTER_USER_RESULT | string>
    loginUser (userBody: UserBody) : Promise<LOGIN_USER_RESULT | string>
     getAllUsers(): RegisterBody[]
}