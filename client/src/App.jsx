import { Routes, Route } from 'react-router-dom';
import UserLayout from './layouts/userLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ChatPage from './components/users/ChatPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="user/:userId" element={<ChatPage />} />
      </Route>
    </Routes>
  );
}
