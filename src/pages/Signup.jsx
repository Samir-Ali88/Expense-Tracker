import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { APP_CONFIG } from '../utils/appConfig';

export default function Signup() {
  const { signup, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setSubmitting(true);
    try {
      await signup(email.trim(), password, name);
      navigate('/', { replace: true });
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') setError('An account with this email already exists.');
      else if (err.code === 'auth/weak-password') setError('Please choose a stronger password (at least 6 characters).');
      else setError('Could not create account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setSubmitting(true);
    try {
      await googleLogin();
      navigate('/', { replace: true });
    } catch {
      setError('Google sign-in failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md relative">
        <div aria-hidden="true" className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-accent/20 blur-[90px] -z-10" />
        <div className="glass-card p-7 sm:p-8">
          <div className="text-center mb-7">
            <div className="w-12 h-12 rounded-2xl btn-primary mx-auto mb-4 flex items-center justify-center font-serif font-bold text-xl">
              N
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-dark dark:text-ink-light">Create account</h1>
            <p className="text-sm text-ink-darkMuted dark:text-ink-muted mt-1">Your private space in {APP_CONFIG.appName}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">Full Name</label>
              <input type="text" required placeholder="Alex Rivera" value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">Email</label>
              <input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">Password</label>
              <input type="password" required minLength={6} autoComplete="new-password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" />
            </div>
            {error && <p className="text-xs text-status-danger font-medium" role="alert">{error}</p>}
            <button type="submit" disabled={submitting} className="btn-primary w-full min-h-[48px] text-sm font-semibold">
              {submitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />
            <span className="text-xs text-ink-darkMuted dark:text-ink-muted">or</span>
            <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={handleGoogle}
            className="w-full min-h-[48px] rounded-[14px] border border-black/10 dark:border-white/12 bg-black/[0.03] dark:bg-white/[0.04] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] text-sm font-medium text-ink-dark dark:text-ink-light flex items-center justify-center gap-2.5 transition-all"
          >
            Continue with Google
          </button>

          <p className="text-center text-xs text-ink-darkMuted dark:text-ink-muted mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-accent font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
