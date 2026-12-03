import { IUser, LoginData, ReturnedAuthData, ServerData } from "@/types/server.types";
import Cookies from "js-cookie";



export default class AuthMethods {
    public static async login(data: LoginData): Promise<ReturnedAuthData | never> {
        const req = await fetch('/api/login', {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json"
            }
        })

        const res: ServerData<ReturnedAuthData> = await req.json();

        if(!req.ok) throw new Error(res.message)

        Cookies.set(import.meta.env.VITE_ACCESS_TOKEN_NAME, res.data.token)

        return res.data;
    }
    public static async register(data: IUser): Promise<ReturnedAuthData | never> {
      const req = await fetch('/api/register', {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json"
        }
      })
      
        const res: ServerData<ReturnedAuthData> = await req.json();

        if(!req.ok) throw new Error(res.message)
        
        return res.data; 
    }

    public static async check_auth() {
        const req = await fetch('/api/check-auth', {
            headers: {
                "Authorization": `Bearer ${Cookies.get(import.meta.env.VITE_ACCESS_TOKEN_NAME)}`
            }   
        })
        
        const res: ServerData<IUser> = await req.json();
        
        if(!req.ok) throw new Error(res.message)
        
        return res.data;
    }

    public static async refresh() {
        const req = await fetch('/api/refresh', {
            method: "POST",
            credentials: 'include' 
        })

        const res: ServerData<ReturnedAuthData> = await req.json()

        
        if(!req.ok) throw new Error(res.message)

        return res.data;
    }
}