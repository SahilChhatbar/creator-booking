const ROW_VARIANTS = {
  stone: {
    base: 'bg-[#F1F0EC]',
    selected: 'border-[1.5px] border-[#17171C]',
    unselected: 'border border-[#E2E0E6] hover:border-[#C8C5D0]',
  },
  white: {
    base: 'bg-white',
    selected: 'border-[1.5px] border-[#17171C]',
    unselected: 'border border-[#E2E0E6] hover:border-[#C8C5D0]',
  },
};

/**
 * Reusable selectable option row (e.g. font picker, plan/setting selector).
 */
export function SelectRow({
  leading,
  label,
  selected = false,
  variant = 'stone',
  onClick,
  className = '',
}) {
  const styleConfig = ROW_VARIANTS[variant] ?? ROW_VARIANTS.stone;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`box-border w-full self-stretch flex flex-row items-center px-[14px] py-[10px] min-h-[44px] gap-[12px] rounded-[10px] text-left transition-colors cursor-pointer ${
        styleConfig.base
      } ${selected ? styleConfig.selected : styleConfig.unselected} ${className}`}
    >
      {leading && <span className="shrink-0">{leading}</span>}
      <span className="font-sans font-normal text-[13px] leading-[16px] text-[#353241]">
        {label}
      </span>
    </button>
  );
}
