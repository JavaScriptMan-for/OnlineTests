import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"

const ACCESS_SECRET_KEY = process.env.ACCESS_SECRET_KEY!;

export interface AccessPayload {
  userId: string;
  email: string;
  fullname: string;
  role: string;
  subjects?: string[];
}

export const decodeToken = (token: string, secret: string) => {
    try {
        return jwt.verify(token, secret)
    } catch (error) {
        return null;
    } 
}

export default function check_auth(req: Request, res: Response, next: NextFunction) {
    const error_message = "Вы не авторизованы!";

    const auth_header = req.headers['authorization']
    if(!auth_header) return res.status(401).json({message: error_message})

    const token = auth_header.split(" ")[1]
    if(!token) return res.status(401).json({message: error_message})

    const decoded = decodeToken(token, ACCESS_SECRET_KEY) as AccessPayload | null
    if(!decoded) return res.status(401).json({message: error_message})


    try {
       req.user = jwt.verify(token, ACCESS_SECRET_KEY) as AccessPayload;
       return next();
     } catch (error) {
       if (error instanceof jwt.TokenExpiredError) {
         return res
           .status(401)
           .json({ message: 'Токен истёк', code: 'TOKEN_EXPIRED' });
       }
       return res.status(401).json({ message: 'Вы не авторизованы!' });
     }
}