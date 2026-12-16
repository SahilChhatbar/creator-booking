const SLIDER_SIZE_CLASSES = {
  sm: {
    track: 'h-[3px]',
    thumb: 'w-[14px] h-[14px]',
  },
  md: {
    track: 'h-[4px]',
    thumb: 'w-[18px] h-[18px]',
  },
};

const SLIDER_THUMB_VARIANTS = {
  neutral: 'bg-[#D9D9D9] shadow-[0px_1px_3px_rgba(0,0,0,0.15)]',
  light: 'bg-white border border-[#E2E0E6] shadow-[0px_1px_3px_rgba(0,0,0,0.15)]',
  dark: 'bg-[#18171D] shadow-[0px_1px_3px_rgba(0,0,0,0.2)]',
};

/**
 * Reusable horizontal range slider with optional flanking icons and size/thumb variants.
 */
export function Slider({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  leftSlot,
  rightSlot,
  size = 'md',
  thumbVariant = 'neutral',
  ariaLabel = 'Slider',
  className = '',
}) {
  const sizeConfig = SLIDER_SIZE_CLASSES[size] ?? SLIDER_SIZE_CLASSES.md;
  const thumbClass =
    SLIDER_THUMB_VARIANTS[thumbVariant] ?? SLIDER_THUMB_VARIANTS.neutral;

  const span = max - min || 1;
  const clamped = Math.min(max, Math.max(min, value));
  const percent = ((clamped - min) / span) * 100;

  return (
    <div
      className={`w-full flex flex-row items-center gap-[14px] h-[20px] ${className}`}
    >
      {leftSlot && <div className="shrink-0 flex items-center">{leftSlot}</div>}

      <div className="relative flex-1 flex items-center h-[20px]">
        <div
          className={`w-full ${sizeConfig.track} bg-[#E2E0E6] rounded-full`}
        />
        <div
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full ${sizeConfig.thumb} ${thumbClass}`}
          style={{ left: `${percent}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={clamped}
          aria-label={ariaLabel}
          onChange={(event) => onChange?.(Number(event.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
        />
      </div>

      {rightSlot && (
        <div className="shrink-0 flex items-center">{rightSlot}</div>
      )}
    </div>
  );
}
