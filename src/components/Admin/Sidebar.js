import React from 'react';
import { RiAddCircleFill, RiDashboardFill, RiEyeFill, RiUser3Fill } from 'react-icons/ri';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  return (
    <div
      className="flex flex-col items-center h-full p-8 space-y-8"
      style={{ boxShadow: '-2px 0 10px rgba(107,70,193,0.5)' }}
    >
      <LinkButton
        Icon={RiDashboardFill}
        Text="Dashboard"
        url="/dashboard"
        active={location.pathname === '/dashboard'}
      />
      <LinkButton
        Icon={RiAddCircleFill}
        Text="Create Courses"
        url="/createcourses"
        active={location.pathname === '/createcourses'}
      />
      <LinkButton
        Icon={RiEyeFill}
        Text="Courses"
        url="/Admincourses"
        active={location.pathname === '/Admincourses'}
      />
      <LinkButton
        Icon={RiUser3Fill}
        Text="Users"
        url="/users"
        active={location.pathname === '/users'}
      />
    </div>
  );
};

export default Sidebar;

function LinkButton({ url, Icon, Text, active }) {
  return (
    <Link to={url}>
      <button
        className={`flex items-center px-2 py-1 text-lg rounded-md ${
          active ? 'text-purple-600' : ''
        }`}
      >
        <Icon className="m-2" />
        {Text}
      </button>
    </Link>
  );
}
