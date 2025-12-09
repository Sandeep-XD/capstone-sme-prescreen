import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Checklist from '../../components/Checklist.jsx';
import useApplicationStore from '../../store/applicationStore.js';

function ApplicationDetail() {
  const { id } = useParams();
  const { current, load, missing, invalid, submit } = useApplicationStore();

  useEffect(() => {
    load(id);
  }, [id, load]);

  if (!current) return <p>Loading...</p>;

  const onSubmit = async () => {
    try {
      await submit(id);
    } catch (err) {
      // handled in store
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-xl font-semibold">Application {current._id}</h3>
        <p className="text-slate-600">Status: {current.status}</p>
      </div>
      <Checklist
        applicationId={id}
        requirements={current.requirementsSnapshot || []}
        documents={current.documents || []}
        missing={missing}
        invalid={invalid}
        onUploadComplete={() => load(id)}
      />
      <div className="flex gap-3">
        <button onClick={onSubmit} className="rounded-md bg-indigo-600 px-4 py-2 text-white">
          Submit for review
        </button>
        {(missing.length || invalid.length) ? (
          <div className="text-sm text-red-600">
            Missing: {missing.join(', ') || 'none'} | Invalid: {invalid.join(', ') || 'none'}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default ApplicationDetail;

