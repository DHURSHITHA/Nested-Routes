import React from 'react';
import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div>
      <Sidebar />

      <div style={{ marginLeft: '240px', padding: '20px' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
