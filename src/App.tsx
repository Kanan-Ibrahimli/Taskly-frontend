import { Route, Routes } from 'react-router-dom';

import './App.css';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Registration from '@/pages/Registration';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="/signup" element={<Registration />} />
    </Routes>
  );
}

export default App;
