import { useEffect } from 'react';

const MODAL_SIZE_CLASSES = {
  xs: 'max-w-[380px]',
  sm: 'max-w-[440px]',
  md: 'max-w-[526px]',
  lg: 'max-w-[560px]',
  xl: 'max-w-[640px]',
};

const MODAL_PADDING_CLASSES = {
  none: 'p-0',
  sm: 'p-5',
  md: 'p-8',
  lg: 'p-10',
};

const MODAL_RADIUS_CLASSES = {
  md: 'rounded-[16px]',
  lg: 'rounded-[24px]',
};

const BACKDROP_CLASSES = {
  lightBlur: 'bg-white/80 backdrop-blur-[2px]',
  frosted: 'bg-white/50 backdrop-blur-[9.3px]',
  scrim: 'bg-white/[0.17]',
  scrimDark: 'bg-[#18171D]/45',
  darkBlur: 'bg-black/40 backdrop-blur-[2px]',
  solid: 'bg-black/50',
};

/**
 * Reusable centered modal dialog with configurable backdrop, size, padding, and radius variants.
 */
export function Modal({
  isOpen,
  onClose,
  children,
  size = 'md',
  padding = 'md',
  radius = 'md',
  backdrop = 'lightBlur',
  closeOnBackdrop = true,
  closeOnEscape = true,
  className = '',
  ariaLabel,
  ariaLabelledBy,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && closeOnEscape) {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeOnEscape, onClose]);

  if (!isOpen) return null;

  const sizeClass = MODAL_SIZE_CLASSES[size] ?? MODAL_SIZE_CLASSES.md;
  const paddingClass =
    MODAL_PADDING_CLASSES[padding] ?? MODAL_PADDING_CLASSES.md;
  const radiusClass =
    MODAL_RADIUS_CLASSES[radius] ?? MODAL_RADIUS_CLASSES.md;
  const backdropClass =
    BACKDROP_CLASSES[backdrop] ?? BACKDROP_CLASSES.lightBlur;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${backdropClass}`}
      onClick={closeOnBackdrop ? onClose : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      <div
        className={`box-border w-full ${sizeClass} ${paddingClass} ${radiusClass} bg-white border border-[#E2E0E6] shadow-[0px_4px_12px_rgba(0,0,0,0.08)] overflow-hidden ${className}`}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
