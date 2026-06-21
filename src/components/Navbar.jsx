import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { product } from "../assets/assets";

const Navbar = () => {
  const { user, authLoading, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-4 shadow-sm backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link
          to="#"
          className="text-xl font-semibold tracking-tight text-slate-900"
        >
          <img className="w-20" src={product.logo_pic} alt="" />
        </Link>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>

        <nav
          className={`flex flex-col gap-3 sm:flex-row sm:items-center ${menuOpen ? "block" : "hidden"} sm:block`}
        >
          {authLoading ? (
            <span className="text-sm text-slate-500">Checking auth...</span>
          ) : isAuthenticated ? (
            <>
              {" "}
              <div className="flex items-center gap-3 justify-between">
                <Link
                  to="/home"
                  className="text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  Home
                </Link>
                <Link
                  to="#"
                  className="text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  Service
                </Link>
                <Link
                  to="#"
                  className="text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  About
                </Link>
                <span className="text-sm text-slate-500 sm:ml-4">
                Hello, {user?.name}
              </span>
              <button
                onClick={logout}
                className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-700"
              >
                Logout
              </button>
              </div>
              
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-700"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
