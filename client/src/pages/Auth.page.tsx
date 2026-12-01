import { FC, useEffect, useState, useMemo } from "react";
import "@styles/auth.scss"
import { Link } from "react-router-dom";

import AuthButton from "@/components/AuthButton";
import Select from "@/components/Select";

const LoginPart: FC = () => {

    return (
        <>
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
        </>
    )
}

const RegisterPart = () => {
    const [role, setRole] = useState<string>('')
    const [isExtended, setIsExtended] = useState<boolean>(false)

    const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])

    const selectSubject = (subject: string) => {
        setSelectedSubjects(prev => prev.includes(subject.toLowerCase()) == true ? prev.filter(el => el != subject) : [...prev, subject])
    }

    useEffect(() => {
        console.log(selectedSubjects)
    }, [selectedSubjects])

    const subjects = useMemo(() => {
        if(isExtended) {
        return [
            'математика',
            'русский язык',
            'физика',
            'информатика',
            "биология",
            "химия",
            "английский язык",
            "история",
            "обществознание",
            "музыка",
            "технология",
            "ИЗО",
            "литература",
            "география",
            "физ-ра",
            "ОБЖ",
            "инд. проект"
        ]
    } else {
        return [
            'математика',
            'русский язык',
            'физика',
            'информатика',
            "биология",
            "химия",
        ]
    }
    }, [isExtended])

    return (
        <>
            <div id="hi">
                <h1>Registration</h1>
                <h2>Добро пожаловать на платформу!</h2>
            </div>
            <label htmlFor="email_input">Email:</label>
            <input
                id="email_input"
                type="text"
                placeholder="Введите email..." 
                 />
                <label htmlFor="fullname_input">ФИО:</label>
                <input 
                id="fullname_input"
                type="text"
                placeholder="Введите ФИО..."
                />
            <label htmlFor="password_input">Пароль:</label>
            <input
            id="password_input" 
            type="password"
            placeholder="Введите пароль..."
            />
            <label htmlFor="role_select">Роль:</label>
            <Select id="role_select" value={role} onChange={setRole} placeholder="Выберите роль:" options={['Ученик', 'Учитель']}></Select>
            { role == 'Учитель' &&
                <>
                <label>Предметы:</label>
                <div id="subjects">
                    {
                        subjects.map((subject, index) =>
                            <div className="one_subject" key={index}>
                                <label htmlFor={index.toString()}>{subject}</label>
                                <input onChange={() => selectSubject(subject)} type="checkbox" name={subject} id={index.toString()} />
                            </div>
                        )
                    }
                </div>
                 <span onClick={() => setIsExtended(!isExtended ? true : false)} id="extend">{!isExtended ? 'Раскрыть ещё...' : 'Скрыть'}</span>
                </>
            }
        </>
    )
}

const AuthPage: FC = () => {

    const [isLogin, setIsLogin] = useState<boolean>(false)
    

    useEffect(() => {
        const block: HTMLDivElement | null = document.querySelector('.auth')
        const form: HTMLFormElement | null = document.querySelector('form')
        if(isLogin) {
            if(block && form) {
                block.style.backgroundImage = 'url("/img/bg_login.png")'
                block.style.justifyContent = 'flex-end'
                form.style.marginRight = '4.5vw'
                form.style.height = '70vh'
                form.style.marginTop = '0px'
            } 
      
        } else {
            if(block && form) {
                block.style.backgroundImage = 'url("/img/bg_register.png")'
                block.style.justifyContent = 'flex-start'
                form.style.marginLeft = '4.5vw'
                form.style.height = '90vh'
                form.style.marginTop = '200px'
            } 
        }
    }, [isLogin])

    return (
       <div className="auth">
            <form>
                {isLogin ? <LoginPart /> : <RegisterPart />}
                 <AuthButton>{isLogin ? 'Login' : 'Register'}</AuthButton>
                <span id="other_variants">{isLogin ? 'Нет аккаунта?' : 'Есть аккаунт?'} <Link onClick={() => setIsLogin(isLogin ? false : true)} to='#'>{isLogin ? 'Зарегистрироваться' : 'Войти'}</Link></span>
            </form>
       </div>
    )
}

export default AuthPage