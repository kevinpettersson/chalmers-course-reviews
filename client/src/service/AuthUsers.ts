
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

const isAuthenticated = ref<boolean>(false);
const user = ref<any>(null);

export class AuthUsers {

    private static instance: AuthUsers;

    public login(){

        const token = localStorage.getItem("token")
        if(!token){
            //we need to login in 
            isAuthenticated.value = false 


            
        }

        else{
            isAuthenticated.value = true
            //look at

        }

    }

    //this is curr private as it will be use internally
    private logout(){

    }





}