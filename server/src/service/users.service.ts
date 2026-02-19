import { json } from "express";
import { RegisterBody, UserBody } from "../model/users.interface";
import { generateToken } from "./auth.service";

/**
 * Results for login attempts.
 *
 * - INVALID_EMAIL: Provided email has invalid format.
 * - INVALID_PASSWORD: Provided password has invalid format.
 * - NO_SUCH_USER: Credentials were not recognized (do not reveal whether email or password was wrong).
 */
export enum LOGIN_USER_RESULT {
        INVALID_EMAIL, // invalid format from the user
        INVALID_PASSWORD, // invalid format from the user
        NO_SUCH_USER // credentials not recognized (do not reveal whether email or password was wrong)
} 
/**
 * Results for registration attempts.
 *
 * - INVALID_EMAIL: Provided email has invalid format.
 * - INVALID_PASSWORD: Provided password has invalid format.
 * - INVALID_NAME: Provided name has invalid format.
 * - USER_ALREADY_EXITS: User with the given email already exists.
 */
export enum REGISTER_USER_RESULT {
        INVALID_EMAIL, // invalid format from the user
        INVALID_PASSWORD, // invalid format from the user
        INVALID_NAME, // invalid format from the user
        
        USER_ALREADY_EXITS // user with the given email already exists
} 

/**
 * In-memory users service used for demo and tests.
 *
 * Stores users in memory and provides basic validation and authentication helpers.
 * Not intended for production use (no persistent storage, no password hashing).
 */
export class UsersService {
    private readonly users: RegisterBody[];
    private static instance: UsersService;
    
    private constructor() {
        this.users = []

        // Add a demo user to simplify testing of authentication in development.
        // NOTE: In production this should be removed or controlled via configuration.
        this.addUser("user@email.com", "ABCd1234","user1")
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
    public async registerUser(registerBody: RegisterBody): Promise<REGISTER_USER_RESULT | string> {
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
        if(!this.addUser(email,password,name)){
         return REGISTER_USER_RESULT.USER_ALREADY_EXITS
        }
        else{
            return "succ"
        }
        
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
        if (!this.checkLogin(email,password)) {
            return LOGIN_USER_RESULT.NO_SUCH_USER
        }   
        const user = this.users.find(u => u.email === email);            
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


    getAllUsers(): RegisterBody[]{
        return JSON.parse(JSON.stringify(this.users));
    }


    /**
     * Add a new user to the in-memory store.
     *
     * @param email - user's email
     * @param password - user's password (stored in plain text in this demo)
     * @param name - display name
     * @returns true when the user was added, false if a user with the same email already exists
     */
     private addUser(email: string, password: string, name: string): boolean {
        for (let i = 0; i < this.users.length; i++) {
            // Return false if a user with the same email already exists.
            if (this.users[i].email === email) {
                return false;
            }
        }

        this.users.push({ email: email, password: password, name: name })
        return true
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


    getNameByEmail(email:string):string{
        for (let i = 0; i < this.users.length; i++) {
            if(this.users[i].email ===email){
                return this.users[i].name
            }

        }
        return ""
    }



   


}
