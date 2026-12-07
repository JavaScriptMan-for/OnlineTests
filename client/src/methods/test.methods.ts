import Cookies from "js-cookie"
import { ServerData, ITest } from "@/types/server.types"



export default class TestsMethods {
    public static async get_tests() {
        const req = await fetch('/api/get-tests', {
            headers: {
                "Authorization": `Bearer ${Cookies.get(import.meta.env.VITE_ACCESS_TOKEN_NAME)}`
            }
        })

        const res: ServerData<{tests: ITest[]}> = await req.json()

        if(!req.ok) throw new Error(res.message)

        return res.data.tests;
    }
}