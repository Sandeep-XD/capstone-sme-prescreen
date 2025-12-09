import { Link } from 'react-router-dom';

function Landing() {
  return (
    <section className="mx-auto max-w-4xl space-y-6 text-center">
      <h1 className="text-3xl font-semibold text-slate-900">SME Loan Pre-Screen</h1>
      <p className="text-lg text-slate-600">
        Upload required documents, track validation, and submit your application with confidence. Staff can review and
        override validations in one place.
      </p>
      <div className="flex justify-center gap-3">
        <Link to="/register" className="rounded-md bg-indigo-600 px-4 py-2 text-white">
          Get started
        </Link>
        <Link to="/login" className="rounded-md border border-indigo-600 px-4 py-2 text-indigo-600">
          Login
        </Link>
      </div>
    </section>
  );
}

export default Landing;

