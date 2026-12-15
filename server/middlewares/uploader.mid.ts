import { Request, Response } from "express";
import multer, { Multer } from "multer";
import path from "node:path";

const storage = multer.diskStorage({
    destination: (_req: Request, _file: Express.Multer.File, cb) => {
        cb(null, "uploads/")
    },
    filename: (_req: Request, _file: Express.Multer.File, cb) => {
        const uniqueName = `img-${Math.random()*10**8 + 1}${path.extname(_file.originalname)}`
        cb(null, uniqueName)
    }
})

const file_filter = (_req: Request, _file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowed_extnames = ["image/jpeg", "image/png", "image/jpg", "image/webp"]

    if(allowed_extnames.includes(_file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error("Недопустимое разрешение файла"))
    }
}

const upload = multer({
    storage,
    fileFilter: file_filter,
    limits: { fileSize: 8 * 1024 * 1024 } //8MB
})

export default upload;