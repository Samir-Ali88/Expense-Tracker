import { Github, Linkedin, Mail } from 'lucide-react';
import { APP_CONFIG } from '../utils/appConfig';

export default function About() {
  const { creator, version } = APP_CONFIG;
  const appName = 'SOLO';

  const profile = {
    name: 'Imam Samir Ali',
    role: creator?.role || 'Creator & Developer',
    bio: 'SOLO Expense Tracker is a personal money tracker built by Imam Samir Ali. Log your daily income and spending, set goals, and see where your money goes, synced securely with Google sign-in.',
    email: 'samirali.tech88@gmail.com',
    github: 'https://github.com/Samir-Ali88',
    linkedin: 'https://www.linkedin.com/in/imam-samir-ali/',
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink-dark dark:text-ink-light">
          About {appName}
        </h1>
        <p className="text-xs text-ink-darkMuted dark:text-ink-muted mt-0.5">
          Version {version}
        </p>
      </div>

      <section className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl btn-primary flex items-center justify-center text-xl font-bold shrink-0">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink-dark dark:text-ink-light">
              {profile.name}
            </h2>
            <p className="text-xs text-accent font-medium">{profile.role}</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-ink-darkMuted dark:text-ink-muted">
          {profile.bio}
        </p>
      </section>

      <section className="glass-card p-6 space-y-3">
        <h2 className="text-lg font-semibold text-ink-dark dark:text-ink-light mb-2">
          Contact
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-3 p-3 rounded-[14px] bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] hover:border-accent/40 text-sm text-ink-dark dark:text-ink-light transition-all"
        >
          <Mail className="w-4 h-4 text-accent shrink-0" />
          <span className="truncate">{profile.email}</span>
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 rounded-[14px] bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] hover:border-accent/40 text-sm text-ink-dark dark:text-ink-light transition-all"
        >
          <Github className="w-4 h-4 text-accent shrink-0" />
          <span className="truncate">{profile.github}</span>
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 rounded-[14px] bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] hover:border-accent/40 text-sm text-ink-dark dark:text-ink-light transition-all"
        >
          <Linkedin className="w-4 h-4 text-accent shrink-0" />
          <span className="truncate">{profile.linkedin}</span>
        </a>
      </section>

      <p className="text-xs text-ink-darkMuted dark:text-ink-muted px-1">
        {appName} v{version} · Private personal finance tracker with offline-first Firebase sync.
      </p>
    </div>
  );
}