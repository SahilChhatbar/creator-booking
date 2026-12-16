const AVATAR_SIZE_CLASSES = {
  sm: 'w-[40px] h-[40px]',
  md: 'w-[56px] h-[56px]',
  lg: 'w-[72px] h-[72px]',
};

const AVATAR_SHAPE_CLASSES = {
  circle: 'rounded-full',
  rounded: 'rounded-[12px]',
};

const CHECKERBOARD_STYLE = {
  backgroundColor: '#F3F3F3',
  backgroundImage:
    'linear-gradient(45deg, #E5E5E5 25%, transparent 25%), linear-gradient(-45deg, #E5E5E5 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #E5E5E5 75%), linear-gradient(-45deg, transparent 75%, #E5E5E5 75%)',
  backgroundSize: '12px 12px',
  backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0px',
};

/**
 * Reusable brand/avatar badge supporting image or lo-fi placeholder variants.
 */
export function AvatarPlaceholder({
  src,
  alt = 'Brand logo',
  size = 'md',
  shape = 'circle',
  variant = 'checkerboard',
  className = '',
}) {
  const sizeClass = AVATAR_SIZE_CLASSES[size] ?? AVATAR_SIZE_CLASSES.md;
  const shapeClass = AVATAR_SHAPE_CLASSES[shape] ?? AVATAR_SHAPE_CLASSES.circle;

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${sizeClass} ${shapeClass} object-cover overflow-hidden border border-[#E5E5E5] shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      style={variant === 'checkerboard' ? CHECKERBOARD_STYLE : undefined}
      className={`${sizeClass} ${shapeClass} ${
        variant === 'solid' ? 'bg-[#D9D9D9]' : ''
      } border border-[#E5E5E5] shrink-0 ${className}`}
    />
  );
}
