const SWATCH_SIZES = {
  sm: {
    ring: 'w-[38px] h-[38px]',
    dot: 'w-[28px] h-[28px]',
  },
  md: {
    ring: 'w-[48px] h-[48px]',
    dot: 'w-[36px] h-[36px]',
  },
};

/**
 * Reusable circular color swatch button with active outer ring and label.
 */
export function ColorSwatch({
  color,
  label,
  selected = false,
  size = 'md',
  onClick,
  className = '',
}) {
  const sizeConfig = SWATCH_SIZES[size] ?? SWATCH_SIZES.md;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex flex-col items-center gap-[6px] p-0 bg-transparent border-0 cursor-pointer group focus-visible:outline-none ${className}`}
    >
      <span
        className={`box-border flex items-center justify-center rounded-full transition-colors ${
          sizeConfig.ring
        } ${
          selected
            ? 'border-2 border-[#17171C]'
            : 'border-2 border-transparent group-hover:border-[#E2E0E6]'
        }`}
      >
        <span
          className={`rounded-full ${sizeConfig.dot}`}
          style={{ backgroundColor: color }}
        />
      </span>
      {label && (
        <span className="font-sans font-normal text-[11px] leading-[13px] text-[#6C6C77]">
          {label}
        </span>
      )}
    </button>
  );
}
