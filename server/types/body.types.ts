//Auth body types
export interface RegisterBodyType {
    email: string,
    password: string,
    fullname: string,
    role: 'teacher' | 'student',
    subjects: string[]
}
export interface LoginBodyType {
    email: string,
    password: string
}

//Tests body types
