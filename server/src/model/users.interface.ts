//regestration for User
export interface RegisterBody {
    email : string; 
    password: string; 
    name : string; 
 }
//User Login
export interface UserBody {
    email : string;
    password: string; 
}
//User Message
export interface Message{
    message: string 
    token? : string  
}