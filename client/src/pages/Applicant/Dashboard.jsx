import { Link } from 'react-router-dom';
import useAuthStore from '../../store/authStore.js';

function Dashboard() {
  const { user } = useAuthStore();
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Welcome, {user?.name || user?.email}</h2>
      <p className="text-slate-600">Start a new SME loan application or continue an existing one.</p>
      <div className="flex gap-3">
        <Link to="/applications/new" className="rounded-md bg-indigo-600 px-4 py-2 text-white">
          New application
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;

