import { Route, Routes } from 'react-router-dom';

import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Content from '@/pages/Content';
import Registration from '@/pages/Registration';
import Layout from '@/components/layout/Layout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { ROUTES } from '@/constants/routes';
import Tasks from './pages/Tasks';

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

      <Route
        path={ROUTES.TASKS}
        element={
          <ProtectedRoute>
            <Tasks />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
