import { RegisterBody, User } from "../model/users.interface";


export class UsersService {

    private users: RegisterBody[];
    private static instance: UsersService;

    private constructor() {
        this.users = []
    }


    //singleton pattern for the user in order to be safe multiple deferent lists
    public static getInstance(): UsersService {
        if (!UsersService.instance) {
            UsersService.instance = new UsersService();
        }
        return UsersService.instance;
    }




    registerUser(registerBody: RegisterBody) {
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
    emailVerifier(email: string): Boolean {
        throw new Error("Function not implemented.");
    }


    passwordVerifier(password: string): Boolean {
        throw new Error("Function not implemented.");
    }

    nameVerifier(name: string): Boolean {
        throw new Error("Function not implemented.");
    }

    addUser(email: string, password: string, name: string): Boolean {
        for (let i = 0; i < this.users.length; i++) {
            //we exit if we found an old user
            if (this.users[i].email = email) {
                return false;
            }
        }

        this.users.push({ email: email, password: password, name: name })
        return true
    }


}
