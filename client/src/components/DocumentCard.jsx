import {Link} from 'react-router-dom';
function DocumentCard({ document, onValidate }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold">{document.label}</p>
          <p className="text-sm text-slate-600">{document.storageUrl}</p>
          <p className="text-xs text-slate-500">Status: {document.status}</p>
          {document.validationResult?.errors?.length ? (
            <ul className="mt-1 list-disc pl-4 text-xs text-red-600">
              {document.validationResult.errors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <Link
            to={document.storageUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-slate-100 px-2 py-1 text-xs"
          >
            Preview
          </Link>
          <button
            type="button"
            onClick={() => onValidate?.('validated')}
            className="rounded-md bg-green-100 px-2 py-1 text-xs text-green-700"
          >
            Mark valid
          </button>
          <button
            type="button"
            onClick={() => onValidate?.('rejected')}
            className="rounded-md bg-red-100 px-2 py-1 text-xs text-red-700"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}

export default DocumentCard;

