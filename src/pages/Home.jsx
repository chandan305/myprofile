import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-xl sm:p-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold text-slate-900">Hello, {user?.name} 👋</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Welcome to your secure home page. Your email address is{' '}
            <span className="font-semibold text-slate-900">{user?.email}</span>.
          </p>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Account overview</h2>
            <p className="mt-3 text-sm text-slate-600">You are authenticated with a JSON Web Token stored in localStorage. Use the logout button in the navbar to end your session.</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
