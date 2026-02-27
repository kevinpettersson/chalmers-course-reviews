

export interface RegisterBody {
    email : string; 
    password: string; 
    name : string; 
 }


export interface UserBody {
    email : string;
    password: string; 
}

export interface Message{
    message: string 
    //id?: string 
    token? : string  
}