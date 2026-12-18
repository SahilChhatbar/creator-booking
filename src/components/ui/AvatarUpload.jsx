import { useRef, useState } from 'react';
import defaultAvatarImg from '../../assets/avatar.png';
import plusBadgeImg from '../../assets/plus.png';

const AVATAR_UPLOAD_SIZE_CLASSES = {
  xs: {
    wrapper: 'w-17 h-17',
    badge: 'w-4.5 h-4.5 left-12 top-12',
  },
  sm: {
    wrapper: 'w-18 h-18',
    badge: 'w-5 h-5 left-13 top-13',
  },
  md: {
    wrapper: 'w-22.5 h-22.5',
    badge: 'w-5.5 h-5.5 left-17 top-17',
  },
  lg: {
    wrapper: 'w-28 h-28',
    badge: 'w-6.5 h-6.5 left-21 top-21',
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
  hideBadge = false,
  inputRef: externalInputRef,
  defaultSrc = defaultAvatarImg,
  badgeSrc = plusBadgeImg,
  size = 'md',
  alt = 'Profile avatar',
  className = '',
}) {
  const internalInputRef = useRef(null);
  const inputRef = externalInputRef ?? internalInputRef;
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

      {!hideBadge && (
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
      )}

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
