import { FC, useLayoutEffect } from 'react';
import { ServerData, IUser } from './types/server.types';
import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { Routes, Route } from 'react-router-dom';
import { useAppDispatch } from './store/store';
import { setUser, setIsAuth } from './store/auth.slice';

import AuthLayout from './layouts/Auth.layout';
import NoAuthLayout from './layouts/NoAuth.layout';

import MainPage from '@pages/Main.page';
import Notfound from '@pages/Notfound';
import LoginPage from './pages/Login.page';

const App: FC = () => {

  const dispatch = useAppDispatch()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['check-auth'],
    queryFn: async () => {
      const req = await fetch('/api/check-auth', {
        headers: {
          "Authorization": `Bearer ${Cookies.get(import.meta.env.VITE_ACCESS_TOKEN_NAME)}`
        }   
      })

      const res: ServerData<IUser> = await req.json();

      if(!req.ok) throw new Error(res.message)

      return res.data;
    }
  })

  useLayoutEffect(() => {
    if(isError && !isLoading) {
      dispatch(setIsAuth(false))
    } else if(data) {
      dispatch(setIsAuth(true))
      dispatch(setUser(data))
    }
  }, [data, isLoading, isError])

  return (
    <>
      <Routes>
        <Route path='/auth' element={<NoAuthLayout />}>
          <Route path='login' element={<LoginPage />} />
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
