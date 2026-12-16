const BANNER_SIZE_CLASSES = {
  sm: 'h-[44px] px-3.5 text-[14px] leading-[20px]',
  md: 'h-[52px] px-4 text-[16px] leading-[24px]',
  lg: 'h-[56px] px-4 text-[16px] leading-[24px]',
};

const BANNER_VARIANT_CLASSES = {
  subtle: 'bg-[#F1F0EC] border border-transparent text-[#353241]',
  outline: 'bg-[#FAFAF8] border border-[#E2E0E6] text-[#353241]',
};

/**
 * Reusable summary bar displaying an entered identifier with an inline action (e.g. Edit).
 */
export function IdentifierBanner({
  value,
  actionLabel = 'Edit',
  onAction,
  size = 'md',
  variant = 'subtle',
  className = '',
}) {
  const sizeClass = BANNER_SIZE_CLASSES[size] ?? BANNER_SIZE_CLASSES.md;
  const variantClass =
    BANNER_VARIANT_CLASSES[variant] ?? BANNER_VARIANT_CLASSES.subtle;

  return (
    <div
      className={`w-full self-stretch flex flex-row items-center justify-between gap-3 rounded-[8px] font-geist ${sizeClass} ${variantClass} ${className}`}
    >
      <span className="truncate font-normal text-[#353241]">{value}</span>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 font-geist font-semibold text-[16px] leading-[24px] text-[#18171D] hover:opacity-75 transition-opacity cursor-pointer bg-transparent border-0 p-0"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
