import { RegisterBody, UserBody } from "../model/users.interface";
import { generateToken } from "./auth.service";

export enum LOGIN_USER_RESULT {
        INVALID_EMAIL, // invalid format from the user
        INVALID_PASSWORD, // invalid format from the user
        NO_SUCH_USER // User does not exist or incorrect password TODO Better name?
}
export enum REGISTER_USER_RESULT {
        INVALID_EMAIL, // invalid format from the user
        INVALID_PASSWORD, //invalid format from the user
        INVALID_NAME, //invalid format from the user
        
        USER_ALREADY_EXITS // the user has already exits 
}

export class UsersService {
    private readonly users: RegisterBody[];
    private static instance: UsersService;
    
    private constructor() {
        this.users = []

        //added a demo user in order to simplifier the test of the security layer 
        this.addUser("user@email.com", "ABCd1234","user1")
    }


    //singleton pattern for the user in order to be safe multiple deferent lists
    public static getInstance(): UsersService {
        if (!UsersService.instance) {
            UsersService.instance = new UsersService();
        }
        return UsersService.instance;
    }

    /**
     * 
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
        if(!this.addUser(email,password, name)){
         return REGISTER_USER_RESULT.USER_ALREADY_EXITS
        }
        else{
            return "succ"
        }
        
    }
    /** */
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
        return generateToken({ email: email });
    }

    /** */
    private checkLogin(email:string, password:string):boolean{
        for (let i = 0; i < this.users.length; i++) {
            //we exit if we found an old user wit the correct password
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
    /** */
     private addUser(email: string, password: string, name: string): boolean {
        for (let i = 0; i < this.users.length; i++) {
            //we exit if we found an old user
            if (this.users[i].email === email) {
                return false;
            }
        }

        this.users.push({ email: email, password: password, name: name })
        return true
    }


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

    private nameVerifier(name: string): boolean {
        if (name.length < 2) {
            return false
        }

        return true
    }



   


}
