import { json } from "express";
import { RegisterBody, UserBody } from "../model/users.interface";
import { generateToken } from "./auth.service";
import { REGISTER_USER_RESULT, LOGIN_USER_RESULT } from "./user.enum";
import { IUserService } from "./interfaces/IUserService";
import { UserDBService } from "./UserDBService";



/**
 * In-memory users service used for demo and tests.
 *
 * Stores users in memory and provides basic validation and authentication helpers.
 * Not intended for production use (no persistent storage, no password hashing).
 */
export class UsersService implements IUserService{
    private readonly users: RegisterBody[];
    private static instance: UsersService;
    private userdb: UserDBService = new UserDBService();
    
    private constructor() {
        this.users = []

        // Add a demo user to simplify testing of authentication in development.
        // NOTE: In production this should be removed or controlled via configuration.
        //this.addUser("user@email.com", "ABCd1234","user1")
        
    }
    public async initialize() {
    // Add demo user after tables exist
      const registerBody: RegisterBody = {
        email: "user@email.com",
        password: "ABCd1234",
        name: "user1"
    };
    
    const result = await this.registerUser(registerBody);
    console.log('Demo user created:', result);
}


    /**
     * Singleton pattern: ensures a single UsersService instance across the app.
     */
    public static getInstance(): UsersService {
        if (!UsersService.instance) {
            UsersService.instance = new UsersService();
        }
        return UsersService.instance;
    }

    /**
     * Register a new user after validating inputs.
     *
     * @param registerBody - object with { email, password, name }
     * @returns REGISTER_USER_RESULT enum on validation/error, or the string "succ" on success.
     */
    public async registerUser(registerBody: RegisterBody): Promise<REGISTER_USER_RESULT> {
        const { email, password, name } = registerBody
        if(!this.emailVerifier(email)){
            return REGISTER_USER_RESULT.INVALID_EMAIL
        }
        if(!this.passwordVerifier(password)){
            return REGISTER_USER_RESULT.INVALID_PASSWORD
        }
        if(!this.nameVerifier(name)){
            return REGISTER_USER_RESULT.INVALID_NAME
        }
       
        const result = await this.userdb.registerUser(registerBody)
        //this.users.push({ email: email, password: password, name: name })
        return result
        
    }
    /**
     * Authenticate a user and return a token string on success.
     *
     * @param userBody - object with { email, password }
     * @returns LOGIN_USER_RESULT enum on validation/error, or an auth token string on success.
     */
    public async loginUser (userBody: UserBody) : Promise<LOGIN_USER_RESULT | string> {
        const { email, password, } = userBody
        if (! this.emailVerifier(email)) {
            return LOGIN_USER_RESULT.INVALID_EMAIL
        }
        if (! this.passwordVerifier(password)) {
            return LOGIN_USER_RESULT.INVALID_PASSWORD
        }
        /* if (!this.checkLogin(email,password)) {
            return LOGIN_USER_RESULT.NO_SUCH_USER
        }  */ 
       const result = await this.userdb.loginUser(userBody) 
       if(result != LOGIN_USER_RESULT.DB_SUCC){
        return result
       }
        //const user = this.users.find(u => u.email === email);            
        return generateToken({ email: email,});
    }

    /**
     * Check whether credentials match an existing user.
     *
     * Stops at the first user with a matching email and returns whether the password matches.
     *
     * @param email - user's email
     * @param password - user's password (plain text in this demo service)
     * @returns true if credentials match, false otherwise
     */
    private checkLogin(email:string, password:string):boolean{
        for (let i = 0; i < this.users.length; i++) {
            // If we find a user with matching email, return whether the password matches.
            // Note: this stops searching after the first matching email.
            if (this.users[i].email === email) {
                if(this.users[i].password === password){
                    return true
                }
                else{
                    return false
                }
            }
        }
        return false

    }


    async getAllUsers(): Promise<RegisterBody[]>{
        const users = await this.userdb.getAllUsers()
        return JSON.parse(JSON.stringify(users));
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

        if(hasUppercase || hasLowercase || hasNumber){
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


    async getNameByEmail(email:string):Promise<string>{
       return await this.userdb.getNameByEmail(email)
    }



   


}
export { REGISTER_USER_RESULT };

