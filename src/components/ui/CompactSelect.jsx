import { useEffect, useRef, useState } from 'react';
import dropTriangleIcon from '../../assets/drop-triangle.png';

/**
 * Compact inline select pill used for timezone pickers and compact settings rows.
 */
export function CompactSelect({
  value,
  onChange,
  options = [],
  variant = 'outline',
  size = 'md',
  leftIcon = null,
  ariaLabel,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const normalizedOptions = options.map((option) =>
    typeof option === 'string'
      ? { value: option, label: option }
      : { value: option.value, label: option.label }
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);
  const selectedLabel = selectedOption ? selectedOption.label : String(value ?? '');

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const variantClasses = {
    outline:
      'bg-white border border-[#E2E0E6] text-[#353241] hover:border-[#C9C6CF]',
    subtle:
      'bg-[#F5F6F9] border-0 text-[#18171D] hover:bg-[#ECEEF3]',
  };

  const sizeClasses = {
    sm: 'h-[31px] px-2.5 py-[7px] gap-1.5 text-[13px] leading-[17px] rounded-[8px]',
    md: 'h-[39px] px-3.5 py-2.5 gap-2 text-[13px] leading-[17px] rounded-[10px]',
  };

  const caretBoxClass = size === 'sm' ? 'h-[11px] w-[11px]' : 'h-[12px] w-[12px]';
  const caretImgClass = size === 'sm' ? 'h-[5px] w-[8px]' : 'h-[5px] w-[8.5px]';
  const leftGapClass = size === 'sm' ? 'gap-1.5' : 'gap-2';

  return (
    <div ref={containerRef} className={`relative inline-flex ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`box-border inline-flex w-full cursor-pointer items-center justify-between font-sans font-medium whitespace-nowrap transition-colors focus:outline-none ${
          variantClasses[variant] || variantClasses.outline
        } ${sizeClasses[size] || sizeClasses.md}`}
      >
        <span className={`inline-flex items-center whitespace-nowrap ${leftGapClass}`}>
          {leftIcon && (
            <span className="inline-flex shrink-0 items-center text-[#5F5F69]">
              {leftIcon}
            </span>
          )}
          <span>{selectedLabel}</span>
        </span>
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center transition-transform ${
            isOpen ? 'rotate-180' : ''
          } ${caretBoxClass}`}
        >
          <img
            src={dropTriangleIcon}
            alt=""
            className={`${caretImgClass} object-contain`}
          />
        </span>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 top-full z-50 mt-1.5 max-h-60 min-w-full w-max overflow-y-auto rounded-[12px] border border-[#E2E0E6] bg-white p-1 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
        >
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange?.(opt.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center rounded-[8px] px-3 py-2 text-left text-[13px] leading-[17px] whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#F5F6F9] font-semibold text-[#18171D]'
                      : 'font-medium text-[#353241] hover:bg-[#F5F6F9]'
                  }`}
                >
                  {opt.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
