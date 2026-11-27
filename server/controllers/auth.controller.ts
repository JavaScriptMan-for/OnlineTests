import { Request, Response } from 'express';
import { RegisterBodyType, LoginBodyType } from '@/types/body.types';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto'

import User from '@/models/User.model';
import RefreshTokens from '@/models/RefreshTokens.model';

const ACCESS_SECRET_KEY = process.env.ACCESS_SECRET_KEY || '';
const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET_KEY || '';


class AuthController {
 private hashToken (t: string) {
    return crypto.createHash('sha256').update(t).digest('hex')
}

  public async register(req: Request<{}, {}, RegisterBodyType>, res: Response) {
    try {
      const { email, password, fullname, role, subjects } = req.body;

      const isReg = await User.findOne({ email });
      if (isReg)
        return res
          .status(400)
          .json({ message: 'Пользователь с таким email уже существует...' });

      const hashed_password = bcrypt.hashSync(password, 8);

      const user = new User({
        email,
        password: hashed_password,
        fullname,
        role,
        subjects,
      });
      await user.save();

      const refresh_token = jwt.sign(
        {
          userId: user._id,
          createdAt: Date.now(),
        },
        REFRESH_SECRET_KEY,
        { expiresIn: '30d' }
      );

      const saved_refresh_token = new RefreshTokens({
        token: this.hashToken(refresh_token),
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        userId: user._id,
      });
      if (!saved_refresh_token)
        return res
          .status(500)
          .json({ message: 'Не удалось сохранить refresh token' });
      await saved_refresh_token.save();

      const access_token = jwt.sign(
        {
          userId: user._id,
          fullname: user.fullname,
          email: user.email,
          role: user.role,
          subjects: user.subjects,
        },
        ACCESS_SECRET_KEY,
        { expiresIn: '1h' }
      );

      return res
        .status(200)
        .cookie('refresh_token', refresh_token, {
        httpOnly: true,
        secure: process.env.PROJECT_MODE === 'production',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000,
        path: '/api/auth',
        })
        .json({
          message: 'Пользователь успешно создан!',
          data: { token: access_token },
        })
    } catch (error) {
      console.error(error);
      res
      .status(500).json({ message: 'Ошибка сервера' });
    }
  }
  public async login(req: Request<{}, {}, LoginBodyType>, res: Response) {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });
      if (!user)
        return res.status(400).json({ message: 'Неверный логин или пароль!' });

      const test_password = await bcrypt.compare(password, user.password!);
      if (!test_password)
        return res.status(400).json({ message: 'Неверный логин или пароль!' });

      const refresh_token = jwt.sign(
        {
          userId: user._id,
          createdAt: Date.now(),
        },
        REFRESH_SECRET_KEY,
        { expiresIn: '30d' }
      );

      const saved_refresh_token = new RefreshTokens({
        token: this.hashToken(refresh_token),
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        userId: user._id,
      });
      if (!saved_refresh_token)
        return res
          .status(500)
          .json({ message: 'Не удалось сохранить refresh token' });
      await saved_refresh_token.save();

      const access_token = jwt.sign(
        {
          userId: user._id,
          fullname: user.fullname,
          email: user.email,
          role: user.role,
          subjects: user.subjects,
        },
        ACCESS_SECRET_KEY,
        { expiresIn: '1h' }
      );

      return res
        .status(200)
        .cookie('refresh_token', refresh_token, {
            httpOnly: true,
            secure: process.env.PROJECT_MODE === 'production',
            sameSite: 'strict',
            maxAge: 30 * 24 * 60 * 60 * 1000,
            path: '/api/auth',
        })
        .json({
          message: 'Вы успешно вошли в аккаунт!',
          data: { token: access_token },
        })
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Ошибка сервера' });
    }
  }
}

export default AuthController;
