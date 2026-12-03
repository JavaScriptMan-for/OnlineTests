import { FC, useEffect, useState, useMemo } from "react";
import "@styles/auth.scss"
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";

import AuthButton from "@/components/AuthButton";
import Select from "@/components/Select";
import AuthMethods from "@/methods/auth.methods";
import { IUser, LoginData } from "@/types/server.types";
import { useAppDispatch } from "@/store/store";
import { setIsAuth, setUser } from "@/store/auth.slice";

interface Props {
    onReplace: (data: boolean) => void
}

const LoginPart: FC<Props> = ({onReplace}) => {
    const { register, handleSubmit, formState: { errors, isValid } } = useForm<LoginData>({mode: 'onBlur'})
    const dispatch = useAppDispatch()

    const login_request = useMutation({
        mutationKey: ['login'],
        mutationFn: AuthMethods.login,
        onSuccess: (data) => {
            Cookies.set(import.meta.env.VITE_ACCESS_TOKEN_NAME, data.token)
            dispatch(setIsAuth(true))
            dispatch(setUser(data.user))
        }
    })

    const onSubmit = async (data: LoginData) => {
        login_request.mutate(data)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div id="hi">
                <h1>Login</h1>
                <h2>Добро пожаловать на платформу!</h2>
            </div>
            <label htmlFor="email_input">Email:</label>
            <input
                id="email_input"
                type="text"
                placeholder="Введите email..."
                {...register('email', {
                    required: {
                        message: "Это поле обязательное",
                        value: true
                    },
                    maxLength: {
                        message: "Слишком длинный email",
                        value: 255,
                    },
                    pattern: {
                        message: "Некорректный email",
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    }
                })}
                  />
            {errors.email && <p className="validation-error">{errors.email.message}</p>}
            <label htmlFor="password_input">Пароль:</label>
            <input
                id="password_input"
                type="password"
                placeholder="Введите пароль..."
                {...register('password', {
                    required: "Это поле обязательное",
                    minLength: {
                        value: 6,
                        message: "Пароль слишком короткий"
                    },
                    maxLength: {
                        value: 32,
                        message: "Пароль слишком длинный"
                    }
                })}
                  />
            {errors.password && <p className="validation-error">{errors.password.message}</p>}
            <Link id="forgot-password" to='/auth/forgot-password'>Забыл пароль?</Link>
            <AuthButton disabled={!isValid}>Login</AuthButton>
            <span id="other_variants">Есть аккаунт? <Link onClick={() => onReplace(false)} to='#'>Зарегистрироваться</Link></span>
            {login_request.isError && !login_request.isPending && <p className="server-error">{login_request.error.message}</p>}
        </form>
    )
}

const RegisterPart: FC<Props> = ({ onReplace }) => {
    const dispatch = useAppDispatch()
    const { register, handleSubmit, formState: {errors, isValid} } = useForm<Omit<IUser, 'role' | 'subjects'>>({mode: 'onBlur'})

    const register_request = useMutation({
        mutationKey: ['register'],
        mutationFn: AuthMethods.register,
        onSuccess: (data) => {
            Cookies.set(import.meta.env.VITE_ACCESS_TOKEN_NAME, data.token)
            dispatch(setIsAuth(true))
            dispatch(setUser(data.user))
        }
    })

    const [role, setRole] = useState<string | null>(null)
    const [isExtended, setIsExtended] = useState<boolean>(false)

    const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])

    const selectSubject = (subject: string) => {
        setSelectedSubjects(prev => prev.includes(subject.toLowerCase()) == true ? prev.filter(el => el != subject) : [...prev, subject])
    }

    const onSubmit = async (data: Omit<IUser, 'role' | 'subjects'>) => {
        const true_role = role == 'Учитель' ? 'teacher' : 'student'
        register_request.mutate({
            email: data.email,
            fullname: data.fullname,
            password: data.password,
            role: true_role,
            subjects: selectedSubjects
        })
    }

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
        <form onSubmit={handleSubmit(onSubmit)}>
            <div id="hi">
                <h1>Registration</h1>
                <h2>Добро пожаловать на платформу!</h2>
            </div>
            <label htmlFor="email_input">Email:</label>
            <input
                id="email_input"
                type="text"
                placeholder="Введите email..." 
                {...register('email', {
                    required: {
                        message: "Это поле обязательное",
                        value: true
                    },
                    maxLength: {
                        message: "Слишком длинный email",
                        value: 255,
                    },
                    pattern: {
                        message: "Некорректный email",
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    }
                })}
                />
                {errors.email && <p className="validation-error">{errors.email.message}</p>}
                <label htmlFor="fullname_input">ФИО:</label>
                <input 
                id="fullname_input"
                type="text"
                placeholder="Введите ФИО..."
                {...register('fullname', {
                    required: "Это поле обязательное",
                    minLength: {
                        value: 3,
                        message: "Слишком короткое имя"
                    },
                    maxLength: {
                        value: 32,
                        message: "Слишком длинное имя. Используйте инициалы"
                    }
                })}
                />
            {errors.fullname && <p className="validation-error">{errors.fullname.message}</p>}
            <label htmlFor="password_input">Пароль:</label>
            <input
            id="password_input" 
            type="password"
            placeholder="Введите пароль..."
            {...register('password', {
                    required: "Это поле обязательное",
                    minLength: {
                        value: 6,
                        message: "Пароль слишком короткий"
                    },
                    maxLength: {
                        value: 32,
                        message: "Пароль слишком длинный"
                    }
                })}
            />
            {errors.password && <p className="validation-error">{errors.password.message}</p>}
            <label htmlFor="role_select">Роль:</label>
            <Select id="role_select" value={role ? role : ''} onChange={setRole} placeholder="Выберите роль:" options={['Ученик', 'Учитель']}></Select>
            { role == 'Учитель' &&
                <>
                <label>Предметы:</label>
                <div id="subjects">
                    {
                        subjects.map((subject, index) =>
                            <div className="one_subject" key={index}>
                                <input onChange={() => selectSubject(subject)} type="checkbox" name={subject} id={index.toString()} />
                                <label htmlFor={index.toString()}>{subject}</label>
                            </div>
                        )
                    }
                </div>
                 <span onClick={() => setIsExtended(!isExtended ? true : false)} id="extend">{!isExtended ? 'Раскрыть ещё...' : 'Скрыть'}</span>
                </>
            }
            <AuthButton disabled={!isValid || !role || (role == 'Учитель' && selectedSubjects.length == 0)}>Register</AuthButton>
            <span id="other_variants">Нет аккаунта? <Link onClick={() => onReplace(true)} to='#'>Войти</Link></span>
            {register_request.isError && !register_request.isPending && <p className="server-error">{register_request.error?.message}</p>}
        </form>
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
                form.style.marginTop = '120px'
            } 
        }
    }, [isLogin])

    return (
       <div className="auth">
            <>
                {isLogin ? <LoginPart onReplace={(data: boolean) => setIsLogin(data)}/> : <RegisterPart onReplace={(data: boolean) => setIsLogin(data)}/>}
            </>
       </div>
    )
}

export default AuthPage