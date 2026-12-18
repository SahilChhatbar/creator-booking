const SWATCH_SIZES = {
  sm: {
    ring: 'w-9.5 h-9.5',
    dot: 'w-7 h-7',
  },
  md: {
    ring: 'w-12 h-12',
    dot: 'w-9 h-9',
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
      className={`flex flex-col items-center gap-1.5 p-0 bg-transparent border-0 cursor-pointer group focus-visible:outline-none ${className}`}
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
        <span className="font-sans font-normal text-[11px] leading-3.25 text-[#6C6C77]">
          {label}
        </span>
      )}
    </button>
  );
}
