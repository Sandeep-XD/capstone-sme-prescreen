import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DocumentCard from '../../components/DocumentCard.jsx';
import { getApplication, staffValidateDocument } from '../../services/application.service.js';

function Review() {
  const { id } = useParams();
  const [application, setApplication] = useState(null);

  const load = async () => {
    const app = await getApplication(id);
    setApplication(app);
  };

  useEffect(() => {
    load();
  }, [id]);

  if (!application) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-2xl font-semibold">{application.sme?.name}</h2>
        <p className="text-slate-600">Loan type: {application.loanType}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {(application.documents || []).map((doc) => (
          <DocumentCard
            key={doc._id}
            document={doc}
            onValidate={async (status) => {
              await staffValidateDocument(doc._id, status, status === 'rejected' ? 'Staff rejected' : 'Staff validated');
              load();
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Review;

