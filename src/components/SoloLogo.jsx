export default function SoloLogo({ size = 48, showGlow = true, className = '' }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {showGlow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 rounded-2xl bg-[#6c5ce7]/45 blur-md"
        />
      )}
      <img
        src="/solo-logo.png"
        alt="SOLO logo"
        width={size}
        height={size}
        className="relative h-full w-full rounded-[22%] object-cover shadow-md"
      />
    </div>
  );
}