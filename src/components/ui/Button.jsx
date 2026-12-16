const BASE_CLASSES =
  'box-border inline-flex items-center justify-center gap-2 font-normal transition-colors duration-150 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D4D4D] disabled:pointer-events-none whitespace-nowrap';

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-[14px] leading-[17px]',
  md: 'px-6 py-3 text-[14px] leading-[17px]',
  lg: 'h-[48px] px-6 py-2 font-geist font-semibold text-[16px] leading-[24px]',
  social:
    'h-[42px] px-6 py-2 gap-[10px] font-geist font-semibold text-[16px] leading-[24px]',
};

const RADIUS_CLASSES = {
  sm: 'rounded-[4px]',
  md: 'rounded-[8px]',
  lg: 'rounded-[12px]',
  full: 'rounded-full',
};

const VARIANT_COLOR_CLASSES = {
  primary: {
    neutral:
      'bg-[#4D4D4D] text-white border border-transparent hover:bg-[#3A3A3A] active:bg-[#2E2E2E] disabled:bg-[#E2E2E2] disabled:text-[#9A9A9A]',
    dark: 'bg-[#18171D] text-white border border-transparent hover:bg-[#2B2A33] active:bg-[#100F14] disabled:bg-[#E6E6E8] disabled:text-[#A6A6AD]',
    muted:
      'bg-[#8A8A94] text-white border border-transparent hover:bg-[#7A7A84] active:bg-[#6E6E78] disabled:bg-[#E6E6E8] disabled:text-[#A6A6AD]',
    blue: 'bg-[#2563EB] text-white border border-transparent hover:bg-[#1D4ED8] active:bg-[#1E40AF] disabled:bg-[#DBEAFE] disabled:text-[#93C5FD]',
    danger:
      'bg-[#DC2626] text-white border border-transparent hover:bg-[#B91C1C] active:bg-[#991B1B] disabled:bg-[#FEE2E2] disabled:text-[#FCA5A5]',
  },
  secondary: {
    neutral:
      'bg-white text-[#4D4D4D] border border-[#B3B3B3] hover:bg-[#F5F5F5] active:bg-[#EBEBEB] disabled:opacity-50',
    subtle:
      'bg-[#FAFAF8] text-[#353241] border border-[#E2E0E6] hover:bg-[#F2F1ED] active:bg-[#EAE8E3] disabled:opacity-50',
    dark: 'bg-white text-[#18171D] border border-[#18171D] hover:bg-[#F5F5F5] active:bg-[#EBEBEB] disabled:opacity-50',
    blue: 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] hover:bg-[#DBEAFE] active:bg-[#BFDBFE] disabled:opacity-50',
    danger:
      'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] hover:bg-[#FEE2E2] active:bg-[#FECACA] disabled:opacity-50',
  },
  outline: {
    neutral:
      'bg-transparent text-[#4D4D4D] border border-[#B3B3B3] hover:bg-[#F5F5F5] active:bg-[#EBEBEB] disabled:opacity-50',
    subtle:
      'bg-white text-[#353241] border border-[#E2E0E6] hover:bg-[#FAFAF8] active:bg-[#F2F1ED] disabled:opacity-50',
    dark: 'bg-transparent text-[#18171D] border border-[#353241] hover:bg-[#F0F0F0] active:bg-[#E5E5E5] disabled:opacity-50',
    blue: 'bg-transparent text-[#2563EB] border border-[#2563EB] hover:bg-[#EFF6FF] active:bg-[#DBEAFE] disabled:opacity-50',
    danger:
      'bg-transparent text-[#DC2626] border border-[#DC2626] hover:bg-[#FEF2F2] active:bg-[#FEE2E2] disabled:opacity-50',
  },
  ghost: {
    neutral:
      'bg-transparent text-[#4D4D4D] border border-transparent hover:bg-[#F0F0F0] active:bg-[#E5E5E5] disabled:opacity-50',
    dark: 'bg-transparent text-[#000100] border border-transparent hover:bg-[#E5E5E5] active:bg-[#D9D9D9] disabled:opacity-50',
    blue: 'bg-transparent text-[#2563EB] border border-transparent hover:bg-[#EFF6FF] active:bg-[#DBEAFE] disabled:opacity-50',
    danger:
      'bg-transparent text-[#DC2626] border border-transparent hover:bg-[#FEF2F2] active:bg-[#FEE2E2] disabled:opacity-50',
  },
};

/**
 * Reusable Button component supporting size, variant, color, radius, and icon slots.
 */
export function Button({
  children,
  variant = 'primary',
  color = 'neutral',
  size = 'md',
  radius = 'sm',
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  href,
  type = 'button',
  ...props
}) {
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const radiusClass = RADIUS_CLASSES[radius] ?? RADIUS_CLASSES.sm;
  const variantMap =
    VARIANT_COLOR_CLASSES[variant] ?? VARIANT_COLOR_CLASSES.primary;
  const colorClass = variantMap[color] ?? variantMap.neutral;
  const widthClass = fullWidth ? 'w-full self-stretch' : '';

  const classes = [
    BASE_CLASSES,
    sizeClass,
    radiusClass,
    colorClass,
    widthClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
