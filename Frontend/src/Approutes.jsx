import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './features/Auth/pages/Login';
import Register from './features/Auth/Pages/Register';
import Home from './features/Auth/components/Home';

const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default Approutes;
