import { Outlet } from 'react-router-dom';
import Header from '../components/users/Header';
import Sidebar from '../components/users/Sidebar';
import '../styles/layouts/UserLayout.css';

function UserLayout() {
  return (
    <div className="user-layout">
      <Header />
      <div className="user-layout-body">
        <Sidebar />
        <main className="user-layout-content">
          <Outlet /> 
        </main>
      </div>
    </div>
  );
}

export default UserLayout;
