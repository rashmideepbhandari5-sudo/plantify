import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import PasswordInput from '../components/PasswordInput';
import { loginUser } from '../api/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      });
      const token = data?.token || data?.access || data?.access_token;
      if (token) {
        const storage = remember ? window.localStorage : window.sessionStorage;
        storage.setItem('plantify_token', token);
      }
      setSuccess(data?.message || 'Logged in successfully.');
    } catch (requestError) {
      setError(requestError.message || 'Unable to log in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-cream text-ink antialiased min-h-screen grid lg:grid-cols-2">
      <PageTitle title="Log in — Plantify" />

      {/* image side */}
      <aside className="hidden lg:block relative">
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=75"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"></div>
        <Link
          to="/"
          className="absolute top-8 left-8 flex items-center gap-2 font-display text-2xl text-cream"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Zm0 18c-1 0-3-1-4-4 1 0 3 1 4 3 1-2 3-3 4-3-1 3-3 4-4 4Z" />
          </svg>
          Plantify
        </Link>
        <blockquote className="absolute bottom-12 left-8 right-8 text-cream">
          <p className="font-display text-3xl leading-snug max-w-md">
            "The only shop that told me my flat was too dark for a fiddle leaf
            and sold me a ZZ instead."
          </p>
          <footer className="mt-4 text-sm text-cream/70">
            — Tom H., verified order #10842
          </footer>
        </blockquote>
      </aside>

      {/* form side */}
      <main className="flex flex-col px-6 py-8 sm:px-12">
        <Link
          to="/"
          className="lg:hidden flex items-center gap-2 font-display text-2xl mb-12"
        >
          <svg
            className="w-6 h-6 text-moss-600"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Zm0 18c-1 0-3-1-4-4 1 0 3 1 4 3 1-2 3-3 4-3-1 3-3 4-4 4Z" />
          </svg>
          Plantify
        </Link>

        <div className="m-auto w-full max-w-sm">
          <h1 className="font-display text-4xl mb-2">Welcome back</h1>
          <p className="text-ink/60 text-sm mb-8">
            Log in to see your orders and saved plants.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-clay/25 bg-clay/10 px-4 py-3 text-sm text-[#8f3b1f]"
              >
                {error}
              </div>
            )}
            {success && (
              <div
                role="status"
                className="rounded-xl border border-moss-200 bg-moss-50 px-4 py-3 text-sm text-moss-800"
              >
                {success}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full bg-white border border-sand rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1.5">
                <label htmlFor="pw" className="text-sm">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-ink/50 hover:text-ink underline underline-offset-4"
                >
                  Forgot it?
                </Link>
              </div>
              <PasswordInput
                id="pw"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <label className="flex items-center gap-2.5 text-sm text-ink/70 cursor-pointer">
              <input
                type="checkbox"
                className="accent-moss-600 w-4 h-4"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              Keep me logged in
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-ink text-cream py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition disabled:cursor-wait disabled:opacity-70"
            >
              {loading ? 'Logging in…' : 'Log in'}
            </button>
          </form>

          <p className="mt-8 text-sm text-ink/60 text-center">
            New here?{' '}
            <Link
              to="/register"
              className="text-ink underline underline-offset-4 hover:text-moss-700"
            >
              Create an account
            </Link>
          </p>
        </div>

        <p className="text-xs text-ink/40 text-center mt-8">
          © 2026 Plantify ·{' '}
          <a href="#" className="hover:text-ink">
            Privacy
          </a>{' '}
          ·{' '}
          <Link to="/contact" className="hover:text-ink">
            Help
          </Link>
        </p>
      </main>
    </div>
  );
}
