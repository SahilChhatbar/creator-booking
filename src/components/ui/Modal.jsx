import { useEffect, useRef } from 'react';

const MODAL_SIZE_CLASSES = {
  xs: 'max-w-95',
  sm: 'max-w-110',
  md: 'max-w-131.5',
  lg: 'max-w-140',
  xl: 'max-w-160',
};

const MODAL_PADDING_CLASSES = {
  none: 'p-0',
  sm: 'p-5',
  md: 'p-8',
  lg: 'p-10',
};

const MODAL_RADIUS_CLASSES = {
  md: 'rounded-2xl',
  lg: 'rounded-3xl',
};

const BACKDROP_CLASSES = {
  lightBlur: 'bg-white/80 backdrop-blur-[2px]',
  frosted: 'bg-white/50 backdrop-blur-[9.3px]',
  scrim: 'bg-white/17',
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
  align = 'center',
  topOffset,
  closeOnBackdrop = true,
  closeOnEscape = true,
  className = '',
  ariaLabel,
  ariaLabelledBy,
}) {
  const onCloseRef = useRef(onClose);
  const closeOnEscapeRef = useRef(closeOnEscape);

  useEffect(() => {
    onCloseRef.current = onClose;
    closeOnEscapeRef.current = closeOnEscape;
  });

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && closeOnEscapeRef.current) {
        onCloseRef.current?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClass = MODAL_SIZE_CLASSES[size] ?? MODAL_SIZE_CLASSES.md;
  const paddingClass =
    MODAL_PADDING_CLASSES[padding] ?? MODAL_PADDING_CLASSES.md;
  const radiusClass =
    MODAL_RADIUS_CLASSES[radius] ?? MODAL_RADIUS_CLASSES.md;
  const backdropClass =
    BACKDROP_CLASSES[backdrop] ?? BACKDROP_CLASSES.lightBlur;

  const hasTopOffset = topOffset != null;
  let alignClass = 'items-center justify-center p-4';
  if (hasTopOffset) {
    alignClass = 'items-start justify-center p-4 overflow-y-auto modal-top-placed';
  } else if (align === 'top') {
    alignClass = 'items-start justify-center p-4 lg:pt-15 lg:pb-7 overflow-y-auto';
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex ${alignClass} ${backdropClass}`}
      style={hasTopOffset ? { '--modal-top': `${topOffset}px` } : undefined}
      onClick={closeOnBackdrop ? onClose : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      <div
        className={`box-border w-full ${sizeClass} ${paddingClass} ${radiusClass} bg-white border border-[#E2E0E6] shadow-[0px_4px_12px_rgba(0,0,0,0.08)] overflow-hidden ${hasTopOffset ? 'modal-top-placed-card' : ''} ${className}`}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
