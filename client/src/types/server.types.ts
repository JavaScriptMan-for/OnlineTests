export interface ServerData<T> {
    message: string,
    data: T
}
export interface IUser {
    email: string,
    password: string,
    fullname: string,
    role: 'teacher' | 'student',
    subjects?: string[]
}

export type LoginData = Pick<IUser, 'email' | 'password'>

export interface ReturnedAuthData {
    token: string,
    user: IUser
}