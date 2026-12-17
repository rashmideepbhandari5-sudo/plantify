import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import { requestPasswordReset } from '../api/auth';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setError('Please enter the email linked to your account.');
      return;
    }

    setLoading(true);
    try {
      const data = await requestPasswordReset(trimmedEmail);
      setSentEmail(trimmedEmail);
      setNotice(
        data?.message ||
          `If an account exists for ${trimmedEmail}, you'll receive a password reset link shortly.`,
      );
      setSent(true);
    } catch (requestError) {
      setError(
        requestError.message ||
          'Unable to send the reset link. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSent(false);
    setNotice('');
    setError('');
  };

  return (
    <div className="bg-cream text-ink antialiased min-h-screen grid lg:grid-cols-2">
      <PageTitle title="Forgot password — Plantify" />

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
            "A reset is just a little water and a fresh start."
          </p>
          <footer className="mt-4 text-sm text-cream/70">
            — The Plantify greenhouse team
          </footer>
        </blockquote>
      </aside>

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
          <Link
            to="/login"
            className="mb-6 inline-flex items-center gap-2 text-sm text-ink/55 transition hover:text-ink"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M19 12H5m5-5-5 5 5 5" />
            </svg>
            Back to log in
          </Link>

          {sent ? (
            <div className="rounded-3xl border border-moss-200 bg-white p-7 text-center shadow-[0_24px_60px_-42px_rgba(31,44,28,.45)]">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-moss-100 text-moss-700">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 7h18v12H3zM3 7l9 6 9-6" />
                </svg>
              </span>
              <h1 className="font-display text-3xl mt-4">Check your inbox</h1>
              <p className="text-ink/60 text-sm mt-2 leading-relaxed">
                {notice}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink/45">
                Didn't get it? Check spam or promotions, or make sure{' '}
                <span className="font-medium text-ink/65">{sentEmail}</span> is
                the email on your account.
              </p>
              <Link
                to="/login"
                className="mt-6 inline-flex w-full items-center justify-center bg-ink text-cream py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition"
              >
                Back to log in
              </Link>
              <button
                type="button"
                onClick={handleReset}
                className="mt-3 text-sm text-ink/55 underline underline-offset-4 transition hover:text-ink"
              >
                Try another email
              </button>
            </div>
          ) : (
            <>
              <h1 className="font-display text-4xl mb-2">
                Forgot your password?
              </h1>
              <p className="text-ink/60 text-sm mb-8">
                Enter the email linked to your Plantify account and we'll send
                you a secure link to reset it.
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

                <div>
                  <label htmlFor="email" className="block text-sm mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    autoFocus
                    placeholder="you@example.com"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full bg-white border border-sand rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-ink text-cream py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition disabled:cursor-wait disabled:opacity-70"
                >
                  {loading ? 'Sending link…' : 'Send reset link'}
                </button>
              </form>

              <p className="mt-8 text-sm text-ink/60 text-center">
                Remembered it?{' '}
                <Link
                  to="/login"
                  className="text-ink underline underline-offset-4 hover:text-moss-700"
                >
                  Log in
                </Link>
              </p>
              <p className="mt-3 text-sm text-ink/60 text-center">
                New to Plantify?{' '}
                <Link
                  to="/register"
                  className="text-ink underline underline-offset-4 hover:text-moss-700"
                >
                  Create an account
                </Link>
              </p>
            </>
          )}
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
