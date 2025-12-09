import FileUploader from './FileUploader.jsx';

const statusBadge = (status) => {
  const map = {
    validated: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    rejected: 'bg-red-100 text-red-700',
    missing: 'bg-slate-100 text-slate-600',
  };
  return map[status] || map.missing;
};

function Checklist({ applicationId, requirements, documents = [], missing = [], invalid = [], onUploadComplete }) {
  const docsByKey = {};
  documents.forEach((d) => {
    docsByKey[d.requirementKey] = d;
  });

  const validatedCount = requirements.filter((r) => docsByKey[r.key]?.status === 'validated').length;
  const mandatoryCount = requirements.filter((r) => r.mandatory).length || 1;
  const progress = Math.round((validatedCount / mandatoryCount) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 rounded-full bg-slate-200">
          <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-sm text-slate-600">{progress}% mandatory validated</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {requirements.map((req) => {
          const doc = docsByKey[req.key];
          let status = 'missing';
          if (doc) status = doc.status;
          if (missing.includes(req.key)) status = 'missing';
          if (invalid.includes(req.key)) status = 'rejected';
          return (
            <div key={req.key} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-900">{req.label}</p>
                  <p className="text-sm text-slate-600">
                    {req.mandatory ? 'Mandatory' : 'Optional'} • Allowed: {req.fileTypes?.join(', ')}
                  </p>
                  {req.examples?.length ? (
                    <p className="text-xs text-slate-500">Examples: {req.examples.join(', ')}</p>
                  ) : null}
                </div>
                <span className={`rounded-full px-2 py-1 text-xs ${statusBadge(status)}`}>{status}</span>
              </div>
              {doc ? (
                <div className="mt-2 text-sm text-slate-700">
                  <p>Uploaded: {doc.storageUrl}</p>
                  {doc.validationResult?.errors?.length ? (
                    <ul className="mt-1 list-disc pl-4 text-red-600">
                      {doc.validationResult.errors.map((err) => (
                        <li key={err}>{err}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-600">No file uploaded yet.</p>
              )}
              <div className="mt-3">
                <FileUploader
                  applicationId={applicationId}
                  requirementKey={req.key}
                  onUploadComplete={onUploadComplete}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Checklist;

