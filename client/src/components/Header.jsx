import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-semibold text-indigo-600">
          SME Pre-Screen
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          {user && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              {['staff', 'admin'].includes(user.role) && <Link to="/staff/queue">Staff Queue</Link>}
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
            </>
          )}
          {!user ? (
            <>
              <Link to="/login" className="text-indigo-600">
                Login
              </Link>
              <Link to="/register" className="rounded-md bg-indigo-600 px-3 py-1 text-white">
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="text-slate-500">{user.email}</span>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="rounded-md bg-slate-100 px-3 py-1 text-sm"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;

