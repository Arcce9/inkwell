// client/src/components/NavBar.jsx
//
// Base (unprefixed) classes target mobile first (Section 4.5).
// md: and lg: prefixes layer on enhancements for larger viewports —
// never the reverse.
//
// The links depend on who is signed in. Signed out: Feed, Log in,
// Register. Signed in: Feed, Write, the user's name, Log out.
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth-context";

const linkClass = ({ isActive }) =>
  `text-sm transition-colors ${
    isActive ? "font-semibold text-indigo-600" : "text-gray-600 hover:text-gray-900"
  }`;

export function NavBar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signOut();
    navigate("/");
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
      <div className="flex items-center gap-2 font-bold text-lg text-gray-900">
        <img
          src="/favicon.svg"
          alt=""
          aria-hidden="true"
          className="h-6 w-6"
        />
        <span>Inkwell</span>
      </div>

      <div className="flex items-center space-x-6">
        <NavLink to="/" className={linkClass}>
          Feed
        </NavLink>

        {user ? (
          <>
            <NavLink to="/write" className={linkClass}>
              Write
            </NavLink>
            <span className="text-sm text-gray-600">
              Signed in as {user.displayName}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm text-gray-600 underline"
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={linkClass}>
              Log in
            </NavLink>
            <NavLink to="/register" className={linkClass}>
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
