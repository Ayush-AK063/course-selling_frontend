import React, { useState } from "react";
import { RiDashboardFill, RiLogoutBoxLine, RiMenu5Fill } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../../redux/actions/user";

const Header = ({ isAuthenticated = false, user }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const onclose = () => {
    setIsOpen(false); // This will close the drawer
  };

  const LinkButton = ({ url = "/", title = "Home", onclose }) => {
    return (
      <Link onClick={onclose} to={url}>
        <button>{title}</button>
      </Link>
    );
  };

  const dispatch = useDispatch();

  const logoutHandler = () => {
    onclose();
    dispatch(logout());
  };

  return (
    <div className="relative">
      <button
        onClick={toggleDrawer}
        className="fixed z-20 w-8 h-8 bg-yellow-500 rounded-full top-6 left-6"
      >
        <RiMenu5Fill className="m-2" />
      </button>

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 overflow-auto z-40`}
      >
        <button
          onClick={toggleDrawer}
          className="absolute z-50 text-white top-4 right-4"
        >
          Close
        </button>

        <nav className="mt-10">
          <ul>
            <li className="px-4 py-5 text-2xl font-bold border-y-2 hover:bg-gray-700">
              COURSE BUNDLER
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <LinkButton onclose={onclose} url="/" title="Home" />
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <LinkButton
                onclose={onclose}
                url="/Courses"
                title="Browse All Courses"
              />
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <LinkButton
                onclose={onclose}
                url="/Request"
                title="Request a Course"
              />
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <LinkButton onclose={onclose} url="/Contact" title="Contact Us" />
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <LinkButton onclose={onclose} url="/About" title="About" />
            </li>

            <div className="absolute flex w-4/5 justify-evenly bottom-8">
              {isAuthenticated ? (
                <>
                  <div className="flex flex-col items-center">
                    <div className="flex justify-evenly">
                      <div className="m-4 hover:text-yellow-200">
                        <Link onClick={onclose} to="/profile">
                          <button>Profile</button>
                        </Link>
                      </div>
                      <div className="m-4 hover:text-yellow-200">
                        <button className="flex" onClick={logoutHandler}>
                          <RiLogoutBoxLine className="m-1" />
                          Logout
                        </button>
                      </div>
                    </div>

                    {user && user.role === "admin" && (
                      <div>
                        <Link onClick={onclose} to="/dashboard">
                          <button className="flex text-purple-400">
                            <RiDashboardFill className="m-1" />
                            Dashboard
                          </button>
                        </Link>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link onClick={onclose} to="/login">
                    <button className="px-2 py-1 text-black bg-yellow-200 rounded-md">
                      Login
                    </button>
                  </Link>
                  <p className="pt-1">OR</p>
                  <Link onClick={onclose} to="/Register">
                    <button className="px-2 py-1 text-black bg-yellow-200 rounded-md">
                      Sign Up
                    </button>
                  </Link>
                </>
              )}
            </div>
          </ul>
        </nav>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={toggleDrawer}
          className="fixed inset-0 z-30 bg-black opacity-50"
        ></div>
      )}
    </div>
  );
};

export default Header;
