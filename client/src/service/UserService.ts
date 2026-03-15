
import axios from 'axios'
import { AuthService } from './AuthUsers';



export enum ResponseType {
    INVALID_INPUT,
    SERVER_ERROR,
    
    CREDENTIALS_ARE_TAKEN,
    BAD_CREDENTIALS,

    SUCC
}




export class UserService {

    private static instance: UserService;

    private authUsers:AuthService = AuthService.getInstance();

    private addr: string = import.meta.env.VITE_BASE_URL;


    //we need a singloton method for 
    /**
     * Returns the singleton instance of UserService.
     */
    public static getUserServiceInstance() {
        if (UserService.instance == null) {
            return new UserService();
        }else {
            return UserService.instance;
        }

    }




    private constructor() {

    }


    /**
     * Logs in a user and stores token/id in AuthService on success.
     * Returns a ResponseType describing the outcome.
     */
    public async Login(email: string, password: string): Promise<ResponseType> {
        try {
            const response = await axios.post(this.addr + '/auth/login', {
                email: email, password: password
            })

            const message = response.data.message;
           
            const token = response.data.token;
            const id = response.data.id;

            if (message !== "succ" || token === "") {
                //error with the server
                return ResponseType.SERVER_ERROR
            }

            this.authUsers.setToken(token)
            this.authUsers.setId(id)

            console.log(id)

            return ResponseType.SUCC

        }
        catch (e: any) {
            if (e.response) {
                if(e.response.data.message==="INVALID_INPUT"){
                    return ResponseType.INVALID_INPUT
                } 
                
                if (e.response.data.message==="LOGIN_FAILED"){
                    return ResponseType.BAD_CREDENTIALS
                }
                
                
                else{
                    return ResponseType.SERVER_ERROR
                }
                

            } else {
                return ResponseType.SERVER_ERROR
            }

        }


    }

    /**
     * Registers a new user account.
     * Returns a ResponseType describing success or failure reason.
     */
    public async Register(email: string, password: string, name: string): Promise<ResponseType> {

        try {
            const response = await axios.post(this.addr + '/auth/register',
                { email: email, password: password, name: name })

            const message = response.data.message;

            if (message !== "succ") {
                //error with the server
                return ResponseType.SERVER_ERROR
            }

            return ResponseType.SUCC;


        } catch (e: any) {
            if (e.response) {
                if(e.response.data.message==="INVALID_INPUT"){
                    return ResponseType.INVALID_INPUT
                }

                if(e.response.data.message === "CREDENTIALS_ARE_TAKEN"){
                    return ResponseType.CREDENTIALS_ARE_TAKEN
                }

              else {
                return ResponseType.SERVER_ERROR
            }

            } else {

                return ResponseType.SERVER_ERROR
            }

            
        }


    }

}

