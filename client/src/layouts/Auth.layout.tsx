import { FC, useEffect } from "react";
import "@styles/main_layout.scss"
import { Outlet, useNavigate } from "react-router-dom";
import { useAppSelector } from "@/store/store";

import logo from "/img/logo.png"


const AuthLayout: FC = () => {
    const nav = useNavigate()
    const isAuth = useAppSelector((state) => state.auth.isAuth)

    useEffect(() => {
        if(!isAuth || isAuth == null) {
            nav('/auth/login')
        }
    }, [isAuth])

    return (
        <>
            <header>
                <img src={logo} alt="test up" />
                <nav>
                    
                </nav>
                <button>Профиль</button>
            </header>
          <Outlet />  
        </>
    )
}

export default AuthLayout