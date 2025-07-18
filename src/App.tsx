import { Route, Routes } from 'react-router-dom';

import './App.css';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Registration from '@/pages/Registration';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Content from './pages/Content';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="/signup" element={<Registration />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/content"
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
