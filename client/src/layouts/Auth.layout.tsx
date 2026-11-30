import { FC, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "@/store/store";
import { useNavigate } from "react-router-dom";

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
          <Outlet />  
        </>
    )
}

export default AuthLayout