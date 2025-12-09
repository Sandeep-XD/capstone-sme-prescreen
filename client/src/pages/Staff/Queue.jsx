import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listApplications } from '../../services/application.service.js';

function Queue() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    listApplications().then(setApps);
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Staff Queue</h2>
      <div className="space-y-3">
        {apps.map((app) => (
          <div key={app._id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <p className="font-semibold">{app.sme?.name}</p>
              <p className="text-sm text-slate-600">Status: {app.status}</p>
            </div>
            <Link to={`/staff/review/${app._id}`} className="rounded-md bg-indigo-600 px-3 py-1 text-white">
              Review
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Queue;

