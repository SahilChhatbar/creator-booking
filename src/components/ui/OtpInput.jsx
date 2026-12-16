import { useRef } from 'react';

const OTP_SIZE_CLASSES = {
  sm: 'w-[40px] h-[44px] sm:w-[44px] sm:h-[44px] text-[16px]',
  md: 'w-[44px] h-[48px] sm:w-[56px] sm:h-[56px] text-[20px]',
  lg: 'w-[48px] h-[52px] sm:w-[64px] sm:h-[64px] text-[22px]',
};

/**
 * Reusable segmented OTP digit input supporting keyboard navigation, backspace, and paste.
 */
export function OtpInput({
  length = 6,
  value = '',
  onChange,
  size = 'md',
  error = false,
  disabled = false,
  autoFocus = true,
  className = '',
}) {
  const inputRefs = useRef([]);
  const sizeClass = OTP_SIZE_CLASSES[size] ?? OTP_SIZE_CLASSES.md;
  const digits = Array.from({ length }, (_, idx) => value[idx] ?? '');

  const focusIndex = (idx) => {
    const clamped = Math.max(0, Math.min(length - 1, idx));
    inputRefs.current[clamped]?.focus();
  };

  const updateDigit = (index, char) => {
    const next = [...digits];
    next[index] = char;
    onChange?.(next.join(''));
  };

  const handleChange = (index, event) => {
    const raw = event.target.value.replace(/\D/g, '');
    if (!raw) {
      updateDigit(index, '');
      return;
    }

    if (raw.length > 1) {
      const next = [...digits];
      for (let i = 0; i < raw.length && index + i < length; i += 1) {
        next[index + i] = raw[i];
      }
      onChange?.(next.join(''));
      focusIndex(Math.min(length - 1, index + raw.length));
      return;
    }

    updateDigit(index, raw);
    if (index < length - 1) {
      focusIndex(index + 1);
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace') {
      if (digits[index]) {
        event.preventDefault();
        updateDigit(index, '');
      } else if (index > 0) {
        event.preventDefault();
        updateDigit(index - 1, '');
        focusIndex(index - 1);
      }
      return;
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      focusIndex(index - 1);
    } else if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault();
      focusIndex(index + 1);
    }
  };

  const handlePaste = (index, event) => {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '');
    if (!pasted) return;
    event.preventDefault();

    const next = [...digits];
    for (let i = 0; i < pasted.length && index + i < length; i += 1) {
      next[index + i] = pasted[i];
    }
    onChange?.(next.join(''));
    focusIndex(Math.min(length - 1, index + pasted.length - 1));
  };

  const stateClass = error
    ? 'border-[1.5px] border-[#DB332E] focus:border-[#DB332E] text-[#DB332E]'
    : 'border border-[#E2E0E6] hover:border-[#C8C5D0] focus:border-[#353241] text-[#353241]';

  return (
    <div
      className={`w-full self-stretch flex flex-row justify-between items-start gap-2 ${className}`}
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          autoFocus={autoFocus && index === 0}
          maxLength={length}
          disabled={disabled}
          value={digit}
          aria-invalid={error ? 'true' : undefined}
          aria-label={`Digit ${index + 1} of ${length}`}
          onChange={(event) => handleChange(index, event)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => event.target.select()}
          className={`box-border ${sizeClass} bg-white ${stateClass} rounded-[8px] text-center font-sans font-medium leading-[24px] outline-none transition-colors disabled:bg-[#F5F5F7] disabled:text-[#9E9DA8] disabled:cursor-not-allowed`}
        />
      ))}
    </div>
  );
}
