import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import cookie_parser from "cookie-parser"

import auth_router from '@/routes/auth.routes' 
import tests_router from "@/routes/tests.routes"


const app = express();

app.use(express.json());
app.use(cors());
app.use(cookie_parser())
app.use(express.static('uploads/'))

//Routes
app.use('/api', auth_router)
app.use('/api', tests_router)

//Env
const PORT = process.env.PORT || 5000;
const BASE_URL = process.env.BASE_URL || '';

app.listen(PORT, async () => {
  console.log('Сервер запущен по порту', PORT);
  console.log('Подключение к базе данных...');
  await mongoose
    .connect(BASE_URL)
    .then(() => console.log('Успешное подключение к базе данных!'))
    .catch(error => console.error('Не удалось подключиться к базе данных', error));
});
