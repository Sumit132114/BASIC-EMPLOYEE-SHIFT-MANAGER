import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Users, Bell, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  
  if (!user) return null;

  const isAdmin = user.role === 'ADMIN';

  return (
    <div className="sidebar">
      <div className="d-flex align-items-center mb-5 mt-2">
        <div className="bg-primary text-white p-2 rounded me-2">
          <Calendar size={24} />
        </div>
        <h4 className="mb-0 fw-bold">ShiftManager</h4>
      </div>

      <div className="user-info mb-4 p-3 bg-light rounded text-center">
        <h6 className="mb-1 fw-bold">{user.fullName}</h6>
        <small className="text-muted d-block text-uppercase">{user.role}</small>
      </div>

      <nav className="flex-grow-1">
        {isAdmin ? (
          <>
            <NavLink to="/admin" end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <Users size={18} /> Manage Employees
            </NavLink>
            <NavLink to="/admin/shifts" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <Calendar size={18} /> Manage Shifts
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard" end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <Calendar size={18} /> My Shifts
            </NavLink>
            <NavLink to="/dashboard/notifications" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <Bell size={18} /> Notifications
            </NavLink>
          </>
        )}
      </nav>

      <button onClick={logout} className="btn btn-light d-flex align-items-center justify-content-center text-danger mt-auto">
        <LogOut size={18} className="me-2" /> Logout
      </button>
    </div>
  );
};

export default Sidebar;
