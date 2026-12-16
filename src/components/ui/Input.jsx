import { useId } from 'react';
import { OutlineWarningIcon } from '../icons/AuthIcons';
import { Textfield } from './Textfield';

const LABEL_VARIANT_CLASSES = {
  default: 'font-geist text-[16px] leading-[24px] font-semibold text-[#353241]',
  compact: 'font-sans text-[13px] leading-[16px] font-medium text-[#5F5F69]',
};

const FIELD_GAP_CLASSES = {
  default: 'gap-2',
  compact: 'gap-[6px]',
};

/**
 * Form field wrapper pairing a Textfield with an optional label, top-right action,
 * error/helper text, and optional footer content (e.g. username suggestion chips).
 */
export function Input({
  id,
  label,
  labelAction,
  labelVariant = 'default',
  helperText,
  error,
  footer,
  size = 'md',
  variant = 'default',
  fontFamily = 'geist',
  disabled = false,
  leftAdornment,
  rightAdornment,
  fullWidth = true,
  className = '',
  inputClassName = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const labelClass =
    LABEL_VARIANT_CLASSES[labelVariant] ?? LABEL_VARIANT_CLASSES.default;
  const gapClass =
    FIELD_GAP_CLASSES[labelVariant] ?? FIELD_GAP_CLASSES.default;

  return (
    <div
      className={`${
        fullWidth ? 'w-full self-stretch' : ''
      } flex flex-col ${gapClass} ${className}`}
    >
      {(label || labelAction) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={inputId} className={labelClass}>
              {label}
            </label>
          )}
          {labelAction && <div className="shrink-0">{labelAction}</div>}
        </div>
      )}

      <Textfield
        id={inputId}
        size={size}
        variant={variant}
        fontFamily={fontFamily}
        error={Boolean(error)}
        disabled={disabled}
        fullWidth={fullWidth}
        leftAdornment={leftAdornment}
        rightAdornment={rightAdornment}
        inputClassName={inputClassName}
        {...props}
      />

      {error ? (
        <p
          role="alert"
          className="flex flex-row items-center gap-[6px] font-sans font-normal text-[12px] leading-[15px] text-[#DB332E] m-0"
        >
          <OutlineWarningIcon className="w-[14px] h-[14px] text-[#353241] shrink-0" />
          <span>{error}</span>
        </p>
      ) : (
        helperText && (
          <p className="font-sans text-[12px] leading-[15px] text-[#737373] m-0">
            {helperText}
          </p>
        )
      )}

      {footer}
    </div>
  );
}
