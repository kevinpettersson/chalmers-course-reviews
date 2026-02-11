
import axios from 'axios'

export class UserService {





    async Login(username:string, password:string) { 
        return await axios.post('localhost:8080/login', {
            username: username, password: password
        })
     }

    async Register(username:string, password:string, name:string) { 
        await axios.post('localhost:8080/register',{username: username, password: password, name:name})
        }
     }

