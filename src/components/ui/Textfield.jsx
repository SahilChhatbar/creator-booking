const TEXTFIELD_SIZE_CLASSES = {
  sm: 'h-[40px] px-[12px] text-[14px] leading-[20px]',
  md: 'h-[56px] px-[16px] text-[16px] leading-[24px]',
  lg: 'h-[64px] px-[20px] text-[18px] leading-[26px]',
};

const TEXTFIELD_VARIANT_CLASSES = {
  default:
    'bg-white border border-[#E2E0E6] hover:border-[#C8C5D0] focus-within:border-[#353241]',
  filled:
    'bg-[#F5F5F7] border border-transparent hover:bg-[#EFEFF2] focus-within:bg-white focus-within:border-[#353241]',
};

const TEXTFIELD_FONT_CLASSES = {
  geist: 'font-geist',
  inter: 'font-sans',
};

/**
 * Single-line text input matching the Figma Textfield specification.
 * Supports Default, Hover, Focus, Disabled, and Error states across Placeholder (#6C6C77)
 * and Filled (#353241) values. Pair with a label or helper/error text externally via Input.
 */
export function Textfield({
  size = 'md',
  variant = 'default',
  fontFamily = 'geist',
  error = false,
  disabled = false,
  fullWidth = true,
  leftAdornment,
  rightAdornment,
  className = '',
  inputClassName = '',
  ...props
}) {
  const sizeClass =
    TEXTFIELD_SIZE_CLASSES[size] ?? TEXTFIELD_SIZE_CLASSES.md;
  const fontClass =
    TEXTFIELD_FONT_CLASSES[fontFamily] ?? TEXTFIELD_FONT_CLASSES.geist;

  let stateClass =
    TEXTFIELD_VARIANT_CLASSES[variant] ?? TEXTFIELD_VARIANT_CLASSES.default;
  if (disabled) {
    stateClass =
      'bg-[#F5F5F7] border border-[#E2E0E6] text-[#9E9DA8] cursor-not-allowed';
  } else if (error) {
    stateClass =
      'bg-white border-[1.5px] border-[#DB332E] focus-within:border-[#DB332E]';
  }

  return (
    <div
      className={`box-border flex flex-row items-center gap-2 rounded-[8px] ${fontClass} font-normal transition-colors ${
        fullWidth ? 'w-full self-stretch' : ''
      } ${sizeClass} ${stateClass} ${className}`}
    >
      {leftAdornment && (
        <span className="inline-flex items-center text-[#6C6C77] shrink-0">
          {leftAdornment}
        </span>
      )}
      <input
        disabled={disabled}
        aria-invalid={error ? 'true' : undefined}
        className={`w-full min-w-0 flex-1 bg-transparent outline-none border-none p-0 text-inherit font-normal text-[#353241] placeholder:text-[#6C6C77] disabled:text-[#9E9DA8] disabled:cursor-not-allowed ${inputClassName}`}
        {...props}
      />
      {rightAdornment && (
        <span className="inline-flex items-center text-[#6C6C77] shrink-0">
          {rightAdornment}
        </span>
      )}
    </div>
  );
}
