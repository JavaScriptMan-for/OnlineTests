import { FC, useLayoutEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Routes, Route } from 'react-router-dom';
import { useAppDispatch } from './store/store';
import { setUser, setIsAuth } from './store/auth.slice';
import AuthMethods from './methods/auth.methods';
import Cookies from 'js-cookie';

import AuthLayout from './layouts/Auth.layout';
import NoAuthLayout from './layouts/NoAuth.layout';

import MainPage from '@pages/Main.page';
import Notfound from '@pages/Notfound';
import AuthPage from './pages/Auth.page';

const App: FC = () => {

  const dispatch = useAppDispatch()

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

  return (
    <>
      <Routes>
        <Route path='/auth' element={<NoAuthLayout />}>
          <Route path='login' element={<AuthPage />} />
        </Route>

        <Route path="/" element={<AuthLayout />}>
          <Route path='/' element={<MainPage />} />
        </Route>

        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
};

export default App;
