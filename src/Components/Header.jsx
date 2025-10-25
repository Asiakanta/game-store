import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";

const Header = () => {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout()
      .then(() => {
        // console.log("User logged out");
      })
      .catch((error) => console.error(error));
  };

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-primary font-semibold" : ""
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-primary font-semibold" : ""
          }
        >
          About
        </NavLink>
      </li>

      {!user && (
        <>
          <li>
            <NavLink
              to="/auth/login"
              className={({ isActive }) =>
                isActive ? "text-primary font-semibold" : ""
              }
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/auth/register"
              className={({ isActive }) =>
                isActive ? "text-primary font-semibold" : ""
              }
            >
              Register
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="navbar container mx-auto">
        {/* Left Side */}
        <div className="flex-1">
          <Link
            to="/"
            className="btn btn-ghost normal-case text-xl text-primary font-bold"
          >
            🎮 GameHub
          </Link>
        </div>

        {/* Center Nav Links (for large screens) */}
        <div className="hidden md:flex">
          <ul className="menu menu-horizontal px-1">{navLinks}</ul>
        </div>

        {/* Right Side */}
        <div className="flex-none gap-2">
          {user ? (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                  <img
                    src={user.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                    alt={user.displayName || "User"}
                  />
                </div>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 shadow"
              >
                <li>
                  <Link to="/my-profile" className="justify-between">
                    Profile
                    <span className="badge">New</span>
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="md:hidden">
              <details className="dropdown dropdown-end">
                <summary className="m-1 btn btn-ghost">Menu</summary>
                <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box w-52 shadow">
                  {navLinks}
                </ul>
              </details>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
