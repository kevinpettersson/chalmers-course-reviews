import { RegisterBody, UserBody } from "../model/users.interface";
import { generateToken } from "./auth.service";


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

    public registerUser(registerBody: RegisterBody) {
        const { email, password, name } = registerBody
        if (this.emailVerifier(email) && this.passwordVerifier(password) && this.nameVerifier(name)) {

            if (this.addUser(email, password, name)) {
                return

            } else {
                throw new Error("User already exists");
            }

        }
        else {
            throw new Error("Bad Input parameters");
        }
    }

    public loginUser(userBody: UserBody) {
        const { email, password, } = userBody
        if (this.emailVerifier(email) && this.passwordVerifier(password)) {
            if(this.checkLogin(email, password)){
               
                const token = generateToken({ email: email });

                return token;
            }
            else{
                throw new Error("Incorrect password or username");
            }


        } else {
            throw new Error("Bad Input parameters");
        }
    }

    public logOut(body: UserBody) {
        throw new Error("Method not implemented.");
    }


    private checkLogin(email:string, password:string):boolean{
        for (let i = 0; i < this.users.length; i++) {
            //we exit if we found an old user wit the correct password
            if (this.users[i].email = email) {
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


}
