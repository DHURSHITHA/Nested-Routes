import React, { useState } from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const [openDashboard, setOpenDashboard] = useState(false);

  return (
    <div
      style={{
        width: '240px',
        height: '100vh',
        backgroundColor: '#9a89e6ff',
        position: 'fixed',
        left: 0,
        top: 0,
        padding: '20px'
      }}
    >
      <h4 className="text-white mb-4">My App</h4>

      <Nav className="flex-column">

        <NavLink to="/" className="nav-link text-white">
          Products
        </NavLink>

        <Nav.Link
          className="text-white"
          onClick={() => setOpenDashboard(!openDashboard)}
        >
          Dashboard
        </Nav.Link>

        {openDashboard && (
          <div style={{ marginLeft: '15px' }}>
            <NavLink
              to="/dashboard/profile"
              className="nav-link text-white"
            >
              Profile
            </NavLink>
            <NavLink
              to="/dashboard/settings"
              className="nav-link text-white"
            >
              Settings
            </NavLink>
          </div>
        )}

        <NavLink to="/orders" className="nav-link text-white">
          Orders
        </NavLink>

      </Nav>
    </div>
  );
};

export default Sidebar;
