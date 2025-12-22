import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import Logo from '../assets/logo.png'
import { useState } from "react";

export default function Navbar() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="w-full fixed top-4 z-50 flex justify-center overflow-visible">
      {/* Floating Pill */}
      <div
        className="glass 
                   rounded-full
                   max-w-7xl w-[95%]
                   px-8 py-3
                   flex justify-between items-center
                   shadow-lg backdrop-blur"
      >

        {/* Logo */}
        <Link
          to="/"
          className="text-lg font-bold text-[var(--accent)]"
        >
          <img src={Logo} alt="" className="w-10 h-10" />

        </Link>

        {/* Navigation */}
        <div className="flex items-center space-x-6">

          <Link
            to="/sgpa"
            className="hover:text-[var(--accent)] transition"
          >
            SGPA
          </Link>

          <Link
            to="/cgpa"
            className="hover:text-[var(--accent)] transition"
          >
            CGPA
          </Link>

          {/* Profile Dropdown */}
          {/* Profile Dropdown */}
          {user && token ? (
            <div className="relative group">

              {/* Hover Ring (no gap) */}
              <div
                className="absolute -inset-2 rounded-full
                 bg-[var(--accent)]/20
                 opacity-0 group-hover:opacity-100
                 transition blur-sm"
              />

              {/* Profile Icon */}
              <div
                className="relative z-10 w-9 h-9
             flex items-center justify-center
             rounded-full bg-[var(--accent)]
             text-white font-bold cursor-pointer"
                onClick={() => setOpen(prev => !prev)}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>


              {/* Dropdown (ATTACHED) */}
              <div
                className={`absolute right-0 top-[110%]
    w-35 z-[99999]
    bg-white text-black
    rounded-xl shadow-lg
    origin-top-right transition-all duration-200
    ${open
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                  }
    md:group-hover:opacity-100
    md:group-hover:scale-100
    md:group-hover:visible
  `}
              >


                <Link
                  to="/profile"
                  className="block text-center text-black px-4 py-2 rounded-t-xl
             hover:bg-gray-300 transition-colors duration-200 active:bg-gray-300 transition duration-20"
                >
                  Profile
                </Link>
                {/* Admin */}
                {user?.role === "admin" && token && (
                  <Link
                    to="/admin"
                    className="block text-[#2b7fff] text-center font-medium py-2 px-4 
                    hover:bg-gray-300 transition-colors duration-200 active:bg-gray-300 transition duration-20"
                  >
                    Admin
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full text-center px-4 py-2
                   text-red-500 rounded-b-xl
                   hover:bg-red-500/10 transition
                   hover:bg-red-300 transition-colors duration-200 active:bg-red-300 transition duration-20 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="font-medium text-[var(--accent)]"
            >
              Login
            </Link>
          )}



          {/* Theme Toggle */}
          {/* <ThemeToggle /> */}
        </div>
      </div>
    </nav>
  );
}
