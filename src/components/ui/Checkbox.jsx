/**
 * Reusable Checkbox control with dark active fill and accessible button/input semantics.
 */
export function Checkbox({
  checked = false,
  onChange,
  size = 'md',
  ariaLabel,
  disabled = false,
  className = '',
}) {
  const sizeClasses = {
    sm: 'w-4 h-4 rounded-[4px]',
    md: 'w-[18px] h-[18px] rounded-[5px]',
  };

  const stateClasses = disabled
    ? checked
      ? 'bg-[#F3F2F0] border border-[#D8D5CF] text-[#BEBDC4] cursor-not-allowed'
      : 'bg-[#F7F6F4] border border-[#E6E3DE] text-transparent cursor-not-allowed'
    : checked
      ? 'bg-[#18171D] border border-[#18171D] text-white'
      : 'bg-white border-[1.5px] border-[#D8D5CF] text-transparent hover:border-[#ABA7A0]';

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`inline-flex shrink-0 items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18171D]/25 ${
        sizeClasses[size] || sizeClasses.md
      } ${stateClasses} ${className}`}
    >
      {checked && (
        <svg
          width="11"
          height="9"
          viewBox="0 0 11 9"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1.5 4.5L4.2 7.2L9.5 1.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
