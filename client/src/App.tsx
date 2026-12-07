import { FC, useEffect, useLayoutEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useAppDispatch } from './store/store';
import { setUser, setIsAuth } from './store/auth.slice';
import AuthMethods from './methods/auth.methods';
import Cookies from 'js-cookie';

import AuthLayout from './layouts/Auth.layout';
import NoAuthLayout from './layouts/NoAuth.layout';

import MainPage from '@pages/Main.page';
import Notfound from '@pages/Notfound';
import AuthPage from './pages/Auth.page';
import CreateTestPage from './pages/CreateTest.page';
import TestConstructorPage from './pages/TestConstructor.page';

const App: FC = () => {

  const dispatch = useAppDispatch()
  const location = useLocation()

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['check-auth'],
    queryFn: AuthMethods.check_auth
  })

  const refresh = useMutation({
    mutationKey: ['refresh'],
    mutationFn: AuthMethods.refresh
  })

  useLayoutEffect(() => {

  const initAuth = async () => {
    if (isLoading) return;

    if (data && !isError) {
      dispatch(setIsAuth(true));
      dispatch(setUser(data));
      return;
    }

    try {
      const refreshRes = await refresh.mutateAsync();

      const token = refreshRes?.token;
      if (!token) throw new Error('No token');

      Cookies.set(import.meta.env.VITE_ACCESS_TOKEN_NAME, token);

      const res = await refetch();

      if (res.data && !res.isError) {
        dispatch(setIsAuth(true));
        dispatch(setUser(res.data));
      } else {
        dispatch(setIsAuth(false));
      }
    } catch {
      console.error("Ошибка проверки авторизации")
    }
  };

  initAuth();
}, [data, isLoading, isError])

useEffect(() => {
  const setTitle = (name: string) => document.title = name;

  switch(location.pathname) {
    case '/': setTitle('TestUp. Создавайте тесты быстро и удобно!'); break;
    case '/create-test': setTitle('Панель создания тестов'); break;
    case '/test-constructor': setTitle('Конструктор тестов'); break;
    default: 'Страница не найдена'
  }
}, [location])

  return (
    <>
      <Routes>
        <Route path='/auth' element={<NoAuthLayout />}>
          <Route path='login' element={<AuthPage />} />
        </Route>

        <Route path="/" element={<AuthLayout />}>
          <Route path='/' element={<MainPage />} />
          <Route path='create-test' element={<CreateTestPage />} />
          <Route path='test-constructor' element={<TestConstructorPage />} />
        </Route>

        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
};

export default App;
