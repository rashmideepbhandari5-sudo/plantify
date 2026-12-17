import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import PasswordInput from '../components/PasswordInput';
import { registerUser } from '../api/auth';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser({
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        password: form.password,
      });
      setSuccess(
        data?.message || 'Account created successfully. You can log in now.',
      );
    } catch (requestError) {
      setError(
        requestError.message || 'Unable to create your account. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-cream text-ink antialiased min-h-screen grid lg:grid-cols-2">
      <PageTitle title="Create account — Plantify" />

      <main className="flex flex-col px-6 py-8 sm:px-12 order-2 lg:order-1">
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
          {success ? (
            <div className="rounded-3xl border border-moss-200 bg-white p-7 text-center shadow-[0_24px_60px_-42px_rgba(31,44,28,.45)]">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-moss-100 text-moss-700">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              <h1 className="font-display text-3xl mt-4">Welcome to Plantify</h1>
              <p className="text-ink/60 text-sm mt-2 leading-relaxed">{success}</p>
              <Link
                to="/login"
                className="mt-6 inline-flex w-full items-center justify-center bg-ink text-cream py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition"
              >
                Go to log in
              </Link>
            </div>
          ) : (
            <>
              <h1 className="font-display text-4xl mb-2">
                Start your collection
              </h1>
              <p className="text-ink/60 text-sm mb-8">
                Track orders, save wishlists, get care reminders for what you own.
              </p>

              <form className="space-y-4" onSubmit={handleSubmit}>
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-clay/25 bg-clay/10 px-4 py-3 text-sm text-[#8f3b1f]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="fn" className="block text-sm mb-1.5">
                      First name
                    </label>
                    <input
                      id="fn"
                      type="text"
                      autoComplete="given-name"
                      required
                      value={form.firstName}
                      onChange={updateField('firstName')}
                      className="w-full bg-white border border-sand rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="ln" className="block text-sm mb-1.5">
                      Last name
                    </label>
                    <input
                      id="ln"
                      type="text"
                      autoComplete="family-name"
                      required
                      value={form.lastName}
                      onChange={updateField('lastName')}
                      className="w-full bg-white border border-sand rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                    />
                  </div>
                </div>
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
                    value={form.email}
                    onChange={updateField('email')}
                    className="w-full bg-white border border-sand rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+977 98XX XXX XXX"
                    required
                    value={form.phone}
                    onChange={updateField('phone')}
                    className="w-full bg-white border border-sand rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-moss-500 focus:ring-2 focus:ring-moss-100"
                  />
                </div>
                <div>
                  <label htmlFor="pw" className="block text-sm mb-1.5">
                    Password
                  </label>
                  <PasswordInput
                    id="pw"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={form.password}
                    onChange={updateField('password')}
                  />
                  <p className="text-xs text-ink/50 mt-1.5">
                    At least 8 characters. A plant name doesn't count as strong.
                  </p>
                </div>
                <div>
                  <label htmlFor="pw2" className="block text-sm mb-1.5">
                    Confirm password
                  </label>
                  <PasswordInput
                    id="pw2"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={form.confirmPassword}
                    onChange={updateField('confirmPassword')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-ink text-cream py-3.5 rounded-full text-sm font-medium hover:bg-moss-800 transition !mt-6 disabled:cursor-wait disabled:opacity-70"
                >
                  {loading ? 'Creating account…' : 'Create account'}
                </button>
              </form>
            </>
          )}

          {!success && (
            <p className="mt-8 text-sm text-ink/60 text-center">
              Already have one?{' '}
              <Link
                to="/login"
                className="text-ink underline underline-offset-4 hover:text-moss-700"
              >
                Log in
              </Link>
            </p>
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

      <aside className="hidden lg:block relative order-1 lg:order-2">
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=1200&q=75"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"></div>
        <Link
          to="/"
          className="absolute top-8 right-8 flex items-center gap-2 font-display text-2xl text-cream"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C7 7 5 11 6 16c1 4 5 6 6 6s5-2 6-6c1-5-1-9-6-14Zm0 18c-1 0-3-1-4-4 1 0 3 1 4 3 1-2 3-3 4-3-1 3-3 4-4 4Z" />
          </svg>
          Plantify
        </Link>
        <div className="absolute bottom-12 left-8 right-8 text-cream">
          <p className="text-xs uppercase tracking-[.2em] text-cream/70 mb-3">
            Members get
          </p>
          <ul className="font-display text-2xl space-y-2">
            <li>· Care reminders tuned to your plants</li>
            <li>· Early dibs on rare drops</li>
            <li>· Repotting help from a real person</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
