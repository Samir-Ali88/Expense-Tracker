export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="glass-card p-8 text-center flex flex-col items-center justify-center">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="font-serif text-lg font-semibold mb-1.5 text-ink-dark dark:text-ink-light">
        {title}
      </h3>
      <p className="text-sm text-ink-darkMuted dark:text-ink-muted max-w-xs leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="btn-primary mt-5 px-5 py-2.5 text-sm font-medium min-h-[44px]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
