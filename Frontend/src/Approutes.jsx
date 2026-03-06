import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './features/Auth/pages/Login';
import Register from './features/Auth/Pages/Register';
import Home from './features/Auth/components/Home';
import FaceExpression from './features/Expressions/components/FaceExpression';

const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<FaceExpression />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default Approutes;
