import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import MainPage from '@pages/Main.page';
import Notfound from '@pages/Notfound';

const App: FC = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />

        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
};

export default App;
