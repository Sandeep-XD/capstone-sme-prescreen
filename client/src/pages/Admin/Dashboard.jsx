import { useEffect, useMemo, useState } from 'react';
import { listApplications, decideApplication } from '../../services/application.service.js';
import { formatStatus } from '../../utils/validators.js';

function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const apps = await listApplications();
      setApplications(apps || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return applications;
    return applications.filter((a) => a.status === filter || a.decision?.status === filter);
  }, [applications, filter]);

  const handleDecision = async (id, status) => {
    await decideApplication(id, status, status === 'rejected' ? 'Admin rejected' : 'Admin approved');
    load();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
          <p className="text-slate-600">Review, approve, or reject applications.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600">Filter:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-md border px-2 py-1 text-sm"
          >
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="pre-screen-passed">Pre-screen passed</option>
            <option value="pending">Pending decision</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((app) => (
            <div key={app._id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{app.sme?.name || 'SME'}</p>
                  <p className="text-sm text-slate-600">Loan: {app.loanType}</p>
                  <p className="text-sm text-slate-600">Status: {formatStatus(app.status)}</p>
                  <p className="text-sm text-slate-600">
                    Decision: {formatStatus(app.decision?.status || 'pending')}
                    {app.decision?.reason ? ` • ${app.decision.reason}` : ''}
                  </p>
                  <p className="text-xs text-slate-500">
                    Documents: {(app.documents || []).length} • Created {new Date(app.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleDecision(app._id, 'approved')}
                    className="rounded-md bg-green-100 px-3 py-1 text-sm text-green-700"
                    disabled={app.decision?.status === 'approved'}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(app._id, 'rejected')}
                    className="rounded-md bg-red-100 px-3 py-1 text-sm text-red-700"
                    disabled={app.decision?.status === 'rejected'}
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
          {!filtered.length && <p className="text-slate-600">No applications found.</p>}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;


