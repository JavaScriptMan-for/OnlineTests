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
       (async () => {
    try {
      if (!isLoading && !isError && data) {
        dispatch(setIsAuth(true));
        dispatch(setUser(data));
        return;
      }

      await refresh.mutateAsync();
      Cookies.set(import.meta.env.VITE_ACCESS_TOKEN_NAME, refresh.data?.token || '')
      const res = await refetch();


      console.log(res.data, res.isError)
      if (res.data && !res.isError) {
        dispatch(setIsAuth(true));
        dispatch(setUser(res.data));
        return;
      } else {
        dispatch(setIsAuth(false));
      }
    } catch {
      dispatch(setIsAuth(false));
    }
  })();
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
