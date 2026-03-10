import { ref } from 'vue';

export class AuthService {

    private static instance: AuthService;

    // reactive state
    private token = ref<string | null>(null);
    public isAuthenticated = ref(false);
    
    public id = ref<string | null>("");

    private constructor() {}

    static getInstance(): AuthService {
        if (!AuthService.instance) {
            AuthService.instance = new AuthService();
        }
        return AuthService.instance;
    }

    // LOGIN
    public setToken(newToken: string) {
        this.token.value = newToken;
        this.isAuthenticated.value = true;
    }
    public setId(id: string) {
        this.id.value = id;
        
    }

    // GET TOKEN
    public getToken(): string | null {
        return this.token.value;
    }

    // LOGOUT
    public logout() {
        this.token.value = null;
        this.isAuthenticated.value = false;
    }
}
