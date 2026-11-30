import { FC } from "react";
import { Link } from "react-router-dom";
import AuthButton from "@/components/AuthButton";
import "@styles/auth.scss"

const LoginPage: FC = () => {
    return (
        <div className="auth">
            <form>
                <div id="hi">
                    <h1>Login</h1>
                    <h2>Добро пожаловать на платформу!</h2>
                </div>
                <label htmlFor="email_input">Email:</label>
                <input
                 id="email_input"
                 type="text"
                 placeholder="Введите email..."
                  />
                <label htmlFor="password_input">Пароль:</label>
                <input
                 id="password_input"
                 type="password"
                 placeholder="Введите пароль..."
                  />
                <Link id="forgot-password" to='/auth/forgot-password'>Забыл пароль?</Link>
                <AuthButton>Login</AuthButton>
                <span id="other_variants">Нет аккаунта? <Link to='/auth/register'>Зарегистрироваться</Link></span>
            </form>
        </div>
    )
}

export default LoginPage