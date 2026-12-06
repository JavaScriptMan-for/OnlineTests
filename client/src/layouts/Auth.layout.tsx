import { FC, useEffect } from "react";
import "@styles/main_layout.scss"
import { Outlet, useNavigate, NavLink } from "react-router-dom";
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
                    <NavLink to='/'>Главная страница</NavLink>
                    <NavLink to='/tests'>Тесты</NavLink>
                </nav>
                <div id="buttons">
                    <button>Создать тест</button>
                    <button>Профиль</button>
                </div>       
            </header>
          <Outlet />  
        </>
    )
}

export default AuthLayout