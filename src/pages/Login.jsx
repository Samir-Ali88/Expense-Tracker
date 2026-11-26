import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isFirebaseConfigured } from '../services/firebase';
import { APP_CONFIG } from '../utils/appConfig';

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(getAuthErrorMessage(err.code));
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
    } catch (err) {
      setError(getAuthErrorMessage(err.code));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-accent/20 blur-[90px] -z-10"
        />
        <div className="glass-card p-7 sm:p-8">
          <div className="text-center mb-7">
            <div className="w-12 h-12 rounded-2xl btn-primary mx-auto mb-4 flex items-center justify-center font-serif font-bold text-xl">
              N
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-dark dark:text-ink-light">
              Welcome back
            </h1>
            <p className="text-sm text-ink-darkMuted dark:text-ink-muted mt-1">
              Sign in to {APP_CONFIG.appName}
            </p>
          </div>

          {!isFirebaseConfigured && (
            <div className="mb-5 p-3.5 rounded-[14px] bg-status-warning/15 border border-status-warning/30 text-xs text-status-warning">
              Firebase environment variables are not set yet. Copy <code>.env.example</code> to{' '}
              <code>.env</code> and add your Firebase keys.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">Email</label>
              <input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">Password</label>
              <input type="password" required autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" />
            </div>
            {error && <p className="text-xs text-status-danger font-medium" role="alert">{error}</p>}
            <button type="submit" disabled={submitting} className="btn-primary w-full min-h-[48px] text-sm font-semibold">
              {submitting ? 'Signing in...' : 'Sign In'}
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
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#EA4335" d="M12 5.04c1.9 0 3.51.66 4.82 1.94l3.6-3.6C18.23 1.33 15.37 0 12 0 7.31 0 3.25 2.69 1.27 6.61l4.22 3.27C6.49 7.03 9.02 5.04 12 5.04z" />
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.18-2.01 3.7-4.96 3.7-8.71z" />
              <path fill="#FBBC05" d="M5.49 14.12a7.17 7.17 0 0 1 0-4.24L1.27 6.61a11.98 11.98 0 0 0 0 10.78l4.22-3.27z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.72-2.45 1.16-4.21 1.16-2.98 0-5.51-1.99-6.51-4.74l-4.22 3.27C3.25 21.31 7.31 24 12 24z" />
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-ink-darkMuted dark:text-ink-muted mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-accent font-medium hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function getAuthErrorMessage(code) {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized in Firebase Console yet.';
    default:
      return 'Unable to sign in. Check your connection and credentials.';
  }
}
