import React from "react";
import { Link, useNavigate } from "react-router-dom";
import luLogo from "../assets/lu-logo.webp";
import { useAuth } from "../context/AuthContext";
import {
  LogOut,
  LayoutDashboard,
  Briefcase,
  GraduationCap,
} from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:bg-indigo-500 transition-colors">
                                <GraduationCap className="text-white w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                LU Placement
                            </span>
                        </Link> */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={luLogo}
                alt="Lucknow University Logo"
                className="w-10 h-10 object-contain"
              />

              <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                LU Placement
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link
                  to={
                    user.role === "admin"
                      ? "/admin/dashboard"
                      : "/student/dashboard"
                  }
                  className="flex items-center gap-2 text-neutral-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
                {user.role === "student" && (
                  <Link
                    to="/jobs"
                    className="flex items-center gap-2 text-neutral-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    <Briefcase size={18} />
                    Jobs
                  </Link>
                )}
                <div className="h-6 w-px bg-neutral-800 mx-1"></div>
                <div className="flex items-center gap-3 ml-2">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-white">
                      {user.name}
                    </p>
                    <p className="text-xs text-neutral-500 capitalize">
                      {user.role}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-neutral-400 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-all"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex gap-4">
                <Link
                  to="/login"
                  className="text-neutral-300 hover:text-white px-3 py-2 text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-indigo-500/20"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
