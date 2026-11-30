export interface ServerData<T> {
    message: string,
    data: T
}
export interface IUser {
    email: string,
    password: string,
    fullname: string,
    role: 'teacher' | 'student',
    subjects: string[]
}