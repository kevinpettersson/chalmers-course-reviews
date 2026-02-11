
import axios from 'axios'



export enum ResponseType {

    INVALID_EMAIL,
    INVALID_NAME,
    INVALID_PASSWORD,
    SERVER_ERROR,
    SUCC
}




export class UserService {





    async Login(username: string, password: string) {
        return await axios.post('http://localhost:8080/auth/login', {
            username: username, password: password
        })

        console.log("hello")
    }

    async Register(email: string, password: string, name: string): Promise<ResponseType | undefined> {

        try {

            const response = await axios.post('http://localhost:8080/auth/register', { email: email, password: password, name: name })

            const body = response.data;

            console.log("Status Code:", response.status); 
            //console.log("Response Body:", body);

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
        }


    }

}

