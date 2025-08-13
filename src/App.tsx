import { Route, Routes } from 'react-router-dom';

import './App.css';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Registration from '@/pages/Registration';
import Login from '@/pages/Login';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import Content from '@/pages/Content';
import { ROUTES } from '@/constants/routes';

function App() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path={ROUTES.REGISTER} element={<Registration />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route
        path={ROUTES.CONTENT}
        element={
          <ProtectedRoute>
            <Content />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
