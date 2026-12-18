/**
 * Reusable floating Toast notification pill.
 */
export function Toast({
  isOpen = false,
  message,
  variant = 'success',
  icon = null,
  actionLabel = '',
  onAction,
  className = '',
}) {
  if (!isOpen || !message) return null;

  const variantClasses = {
    success: 'bg-[#1A9E58] text-white',
    neutral: 'bg-[#18171D] text-white',
    danger: 'bg-[#DB332E] text-white',
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-8 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-3 rounded-[12px] px-4 py-3 shadow-[0px_8px_24px_rgba(0,0,0,0.25)] ${
        variantClasses[variant] || variantClasses.success
      } ${className}`}
    >
      {icon ? (
        <span className="inline-flex shrink-0 items-center">{icon}</span>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M3 8.25L6.5 11.75L13 4.75"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className="whitespace-nowrap font-sans text-[13px] leading-[17px] font-medium">
        {message}
      </span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="whitespace-nowrap font-sans text-[13px] leading-[17px] font-bold underline underline-offset-2 transition-opacity hover:opacity-85"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
