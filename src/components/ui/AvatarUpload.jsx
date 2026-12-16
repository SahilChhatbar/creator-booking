import { useRef, useState } from 'react';
import defaultAvatarImg from '../../assets/avatar.png';
import plusBadgeImg from '../../assets/plus.png';

const AVATAR_UPLOAD_SIZE_CLASSES = {
  sm: {
    wrapper: 'w-[72px] h-[72px]',
    badge: 'w-[20px] h-[20px] left-[52px] top-[52px]',
  },
  md: {
    wrapper: 'w-[90px] h-[90px]',
    badge: 'w-[22px] h-[22px] left-[68px] top-[68px]',
  },
  lg: {
    wrapper: 'w-[112px] h-[112px]',
    badge: 'w-[26px] h-[26px] left-[84px] top-[84px]',
  },
};

/**
 * Reusable circular avatar picker with bottom-right plus badge, error ring, and file upload support.
 * Pass `onValidateFile(file)` to validate before reading (return an error string or null).
 * Pass `onFileSelect(dataUrl, file)` to intercept the chosen image (e.g. for a crop modal).
 */
export function AvatarUpload({
  value,
  onChange,
  onFileSelect,
  onValidateFile,
  onFileError,
  error = false,
  defaultSrc = defaultAvatarImg,
  badgeSrc = plusBadgeImg,
  size = 'md',
  alt = 'Profile avatar',
  className = '',
}) {
  const inputRef = useRef(null);
  const [localPreview, setLocalPreview] = useState(null);

  const sizeConfig =
    AVATAR_UPLOAD_SIZE_CLASSES[size] ?? AVATAR_UPLOAD_SIZE_CLASSES.md;
  const previewSrc = value || localPreview || defaultSrc;

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (onValidateFile) {
      const validationError = onValidateFile(file);
      if (validationError) return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      onFileError?.(file);
    };
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;

      if (onFileSelect) {
        onFileSelect(result, file);
      } else {
        setLocalPreview(result);
        onChange?.(file, result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`relative inline-block ${sizeConfig.wrapper} ${className}`}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-label="Upload profile photo"
        aria-invalid={error ? 'true' : undefined}
        className={`box-border relative block ${sizeConfig.wrapper} rounded-full overflow-hidden bg-[#D9D9D9] cursor-pointer p-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#353241] ${
          error ? 'border-2 border-[#E5484D]' : 'border-0'
        }`}
      >
        <img
          src={previewSrc}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </button>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-hidden="true"
        tabIndex={-1}
        className={`absolute ${sizeConfig.badge} rounded-full overflow-hidden cursor-pointer border-0 p-0 flex items-center justify-center bg-[#353241]`}
      >
        <img
          src={badgeSrc}
          alt=""
          className="w-full h-full object-cover"
        />
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        onChange={handleFileChange}
        className="sr-only"
      />
    </div>
  );
}
