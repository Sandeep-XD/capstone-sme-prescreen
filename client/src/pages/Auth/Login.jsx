import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../../store/authStore.js';

function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const onSubmit = async (values) => {
    await login(values.email, values.password);
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
        <div>
          <label className="text-sm text-slate-600">Email</label>
          <input {...register('email')} className="w-full rounded-md border px-3 py-2" type="email" required />
        </div>
        <div>
          <label className="text-sm text-slate-600">Password</label>
          <input {...register('password')} className="w-full rounded-md border px-3 py-2" type="password" required />
        </div>
        <button type="submit" className="w-full rounded-md bg-indigo-600 px-3 py-2 text-white">
          Login
        </button>
      </form>
      <p className="mt-3 text-sm text-slate-600">
        New here? <Link to="/register" className="text-indigo-600">Create account</Link>
      </p>
    </div>
  );
}

export default Login;

