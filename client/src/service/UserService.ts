
import axios from 'axios'



export enum ResponseType {
    INVALID_EMAIL,
    INVALID_NAME,
    INVALID_PASSWORD,
    SERVER_ERROR,
    SUCC
}




export class UserService {

    private static instance: UserService;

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

            //console.log("hello")

            if (message !== "succ" || token === "") {
                //error with the server
                return ResponseType.SERVER_ERROR
            }

            console.log(message+token)

            //this is not so safe, TODO imrpove later with HTTP cookies, will work for now
            localStorage.setItem("token", token)
            
            return ResponseType.SUCC


        }
        catch (e: any) {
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

}

