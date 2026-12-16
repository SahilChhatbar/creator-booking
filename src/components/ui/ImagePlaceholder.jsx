/**
 * Lo-fi wireframe image placeholder block with centered label text.
 */
export function ImagePlaceholder({
  label = 'IMAGE PLACEHOLDER',
  className = '',
  children,
}) {
  return (
    <div
      className={`relative flex items-center justify-center bg-[#D9D9D9] text-[#8C8C8C] text-[14px] leading-[17px] font-normal select-none ${className}`}
      role="img"
      aria-label={label}
    >
      {children ?? <span>{label}</span>}
    </div>
  );
}
