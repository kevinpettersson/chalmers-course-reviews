
import axios from 'axios'
import { AuthService } from './AuthUsers';



export enum ResponseType {
    INVALID_EMAIL,
    INVALID_NAME,
    INVALID_PASSWORD,
    SERVER_ERROR,

    CREDENTIALS_ARE_TAKEN,
    BAD_CREDENTIALS,

    SUCC
}




export class UserService {

    private static instance: UserService;

    private authUsers:AuthService = AuthService.getInstance();

    private addr: string = "http://localhost:8080"


    //we need a singloton method for 
    public static getUserServiceInstance() {
        if (UserService.instance == null) {
            return new UserService();
        }
        else {
            return UserService.instance;
        }

    }




    private constructor() {

    }


    public async Login(email: string, password: string): Promise<ResponseType> {
        try {
            const response = await axios.post(this.addr + '/auth/login', {
                email: email, password: password
            })

            const message = response.data.message;
            const token = response.data.token;

            if (message !== "succ" || token === "") {
                //error with the server
                return ResponseType.SERVER_ERROR
            }

            //console.log(message+token)

            //this is not so safe, TODO imrpove later with HTTP cookies, will work for now
            //localStorage.setItem("token", token)


            this.authUsers.setToken(token)

            
            
            return ResponseType.SUCC

        }
        catch (e: any) {
            if (e.response) {

                if(e.response.data.message==="INVALID_EMAIL_FORMAT"){
                    return ResponseType.INVALID_EMAIL
                }
                if(e.response.data.message==="INVALID_PASSWORD_FORMAT"){
                    return ResponseType.INVALID_PASSWORD
                }

                if(e.response.data.message==="LOGIN_FAILED"){
                    return ResponseType.SERVER_ERROR

                }

                console.error("Server Error Data:", e.response.data);
                console.error("Status Code:", e.response.status);

                return ResponseType.SERVER_ERROR

            } else if (e.request) {

                console.error("No response received:", e.request);

                return ResponseType.SERVER_ERROR
            }

            return ResponseType.SERVER_ERROR
        }


    }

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

                if(e.response.data.message==="INVALID_EMAIL_FORMAT"){
                    return ResponseType.INVALID_EMAIL
                }
                if(e.response.data.message==="INVALID_PASSWORD_FORMAT"){
                    return ResponseType.INVALID_PASSWORD
                }
                if(e.response.data.message==="INVALID_NAME_FORMAT"){
                    return ResponseType.INVALID_NAME
                }
                if(e.response.data.message === "CREDENTIALS_ARE_TAKEN"){
                    return ResponseType.CREDENTIALS_ARE_TAKEN
                }


                //else
                return ResponseType.SERVER_ERROR

            } else if (e.request) {

                console.error("No response received:", e.request);

                return ResponseType.SERVER_ERROR
            }

            return ResponseType.SERVER_ERROR
        }


    }

}

