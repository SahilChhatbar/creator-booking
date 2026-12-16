const SPACING_CLASSES = {
  none: 'my-0',
  sm: 'my-3',
  md: 'my-5',
  lg: 'my-7',
};

/**
 * Reusable horizontal divider with optional centered label.
 */
export function Divider({ label, spacing = 'md', className = '' }) {
  const spacingClass = SPACING_CLASSES[spacing] ?? SPACING_CLASSES.md;

  if (label) {
    return (
      <div
        className={`w-full flex items-center gap-3 ${spacingClass} ${className}`}
      >
        <div className="flex-1 h-px bg-[#F0EEEB]" />
        <span className="text-[12px] leading-[15px] text-[#8C8C8C]">
          {label}
        </span>
        <div className="flex-1 h-px bg-[#F0EEEB]" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      className={`w-full h-px bg-[#F0EEEB] self-stretch ${spacingClass} ${className}`}
    />
  );
}
