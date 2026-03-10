import { UserModel } from "../db/user.db";
import { RegisterBody, UserBody } from "../model/users.interface";
import { IUserService } from "./interfaces/IUserService";
import { REGISTER_USER_RESULT, LOGIN_USER_RESULT } from "./user.enum";
import { generateToken } from "./auth.service";


export class UserDBService implements IUserService {

  private static instance: UserDBService;


  async getNameByEmail(email: string): Promise<string> {
    const user = await UserModel.findOne({ where: { email: email } })
    return user?.name ?? ""
  }

  async getNameById(id: string): Promise<string> {
    const user = await UserModel.findOne({ where: { id: id } })
    return user?.name ?? ""
  }

  /**
 * Register a new user after validating inputs.
 *
 * @param registerBody - object with { email, password, name }
 * @returns REGISTER_USER_RESULT enum on validation/error, or the string "succ" on success.
 */

  async registerUser(registerBody: RegisterBody): Promise<REGISTER_USER_RESULT> {
    const { email, password, name } = registerBody
    if (!this.emailVerifier(email)) {
      return REGISTER_USER_RESULT.INVALID_INPUT
    }
    if (!this.passwordVerifier(password)) {
      return REGISTER_USER_RESULT.INVALID_INPUT
    }
    if (!this.nameVerifier(name)) {
      return REGISTER_USER_RESULT.INVALID_INPUT
    }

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


  /**
    * Authenticate a user and return a token string on success.
    *
    * @param userBody - object with { email, password }
    * @returns LOGIN_USER_RESULT enum on validation/error, or an auth token string on success.
    */
  async loginUser(userBody: UserBody): Promise<LOGIN_USER_RESULT | string > {
    const { email, password, } = userBody

    try {
      const user = await UserModel.findOne({ where: { email: email } })
      if (!user) {
        return LOGIN_USER_RESULT.NO_SUCH_USER
      }
      if (!this.emailVerifier(email)) {
        return LOGIN_USER_RESULT.INVALID_INPUT
      }
      if (!this.passwordVerifier(password)) {
        return LOGIN_USER_RESULT.INVALID_INPUT
      }

      if (password != user.password_hash) {
        return LOGIN_USER_RESULT.NO_SUCH_USER
      }

      console.log("sds")

      return generateToken({ payload: user.id, });
    }
    catch (e: any) {
      return LOGIN_USER_RESULT.DB_FAIL
    }

  }

  /**
  * Validate basic email format.
  * - Minimum length 6
  * - Must contain "@" and "."
  * - Matches simple regex
  */
  private emailVerifier(email: string): boolean {
    if (email.length < 6) {
      return false
    }
    if (!email.includes("@") || !email.includes(".")) {
      return false
    }
    const emailRegex = /^[^@]+@[^@]+\.[^@]+$/.test(email);
    return emailRegex
  }


  /**
   * Validate password strength:
   * - Minimum length 8
   * - Must include at least one uppercase letter, one lowercase letter, and one number.
   */
  private passwordVerifier(password: string): boolean {
    if (password.length < 8) {
      return false;
    }

    const hasUppercase = !/[A-Z]/.test(password);
    const hasLowercase = !/[a-z]/.test(password);
    const hasNumber = !/[0-9]/.test(password);

    if (hasUppercase || hasLowercase || hasNumber) {
      return false
    }

    return true
  }


  /**
   * Validate display name: minimum 2 characters.
   */
  private nameVerifier(name: string): boolean {
    if (name.length < 2) {
      return false
    }

    return true
  }

  /**
   * Singleton pattern: ensures a single UsersService instance across the app.
   */
  public static getInstance(): UserDBService {
    if (!UserDBService.instance) {
      UserDBService.instance = new UserDBService();
    }
    return UserDBService.instance;
  }

}
