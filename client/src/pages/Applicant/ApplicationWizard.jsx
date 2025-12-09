import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Checklist from '../../components/Checklist.jsx';
import useApplicationStore from '../../store/applicationStore.js';

function ApplicationWizard() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      sme: { name: '', businessType: 'trading', pan: '', gstin: '' },
      loanType: 'working_capital',
      amount: 0,
    },
  });
  const [step, setStep] = useState(1);
  const [appId, setAppId] = useState(null);
  const [requirements, setRequirements] = useState([]);
  const [documents, setDocuments] = useState([]);
  const { create, submit, missing, invalid } = useApplicationStore();

  const onCreate = async (values) => {
    const payload = {
      sme: values.sme,
      loanType: values.loanType,
      amount: Number(values.amount),
    };
    const app = await create(payload);
    setAppId(app._id);
    setRequirements(app.requirementsSnapshot || []);
    setStep(2);
  };

  const handleUploadComplete = (doc) => {
    setDocuments((prev) => {
      const filtered = prev.filter((d) => d.requirementKey !== doc.requirementKey);
      return [...filtered, doc];
    });
  };

  const handleSubmitApplication = async () => {
    if (!appId) return;
    try {
      const res = await submit(appId);
      if (res.success) {
        navigate(`/applications/${appId}`);
      }
    } catch (err) {
      // errors handled via state
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Application wizard</h2>
      {step === 1 && (
        <form onSubmit={handleSubmit(onCreate)} className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div>
            <label className="text-sm text-slate-600">SME Name</label>
            <input {...register('sme.name', { required: true })} className="w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="text-sm text-slate-600">Business Type</label>
            <select {...register('sme.businessType', { required: true })} className="w-full rounded-md border px-3 py-2">
              <option value="trading">Trading</option>
              <option value="services">Services</option>
              <option value="manufacturing">Manufacturing</option>
            </select>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-slate-600">Loan Type</label>
              <select {...register('loanType')} className="w-full rounded-md border px-3 py-2">
                <option value="working_capital">Working Capital</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-slate-600">Loan Amount</label>
              <input type="number" {...register('amount')} className="w-full rounded-md border px-3 py-2" />
            </div>
          </div>
          <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 text-white">
            Continue to checklist
          </button>
        </form>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="text-slate-600">Upload mandatory documents to proceed.</p>
          <Checklist
            applicationId={appId}
            requirements={requirements}
            documents={documents}
            missing={missing}
            invalid={invalid}
            onUploadComplete={handleUploadComplete}
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSubmitApplication}
              className="rounded-md bg-indigo-600 px-4 py-2 text-white"
              disabled={Boolean(missing.length || invalid.length)}
            >
              Submit application
            </button>
            {missing.length || invalid.length ? (
              <div className="text-sm text-red-600">
                Missing: {missing.join(', ') || 'none'} | Invalid: {invalid.join(', ') || 'none'}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplicationWizard;

