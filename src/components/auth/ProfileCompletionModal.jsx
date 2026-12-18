import { useId, useRef, useState } from 'react';
import { WarningIcon } from '../icons/AuthIcons';
import { AvatarUpload, Button, Input, Modal } from '../ui';
import { CropPhotoModal } from './CropPhotoModal';

const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg']);
const ALLOWED_EXTENSIONS = /\.(png|jpe?g)$/i;
const USERNAME_PATTERN = /^[a-z0-9._-]{3,30}$/;
const DEFAULT_TAKEN_USERNAMES = new Set([
  'maya',
  'admin',
  'creators',
]);

function buildUsernameSuggestions(firstName, lastName, currentUsername, takenSet) {
  const first = firstName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const last = lastName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const base =
    first ||
    currentUsername
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '') ||
    'creator';

  const candidates = [
    last ? `${base}.${last}` : `${base}.official`,
    last ? `${base}_${last[0]}` : `${base}_1`,
    `its${base}`,
    `${base}hq`,
  ];

  const unique = [];
  for (const candidate of candidates) {
    if (!takenSet.has(candidate) && !unique.includes(candidate)) {
      unique.push(candidate);
    }
    if (unique.length === 3) break;
  }
  return unique;
}

/**
 * Creator profile completion modal matching Figma screen 3f (PRO-001)
 * with photo upload, username availability, and field validation.
 */
export function ProfileCompletionModal({
  isOpen,
  onClose,
  onComplete,
  takenUsernames = DEFAULT_TAKEN_USERNAMES,
}) {
  const titleId = useId();
  const avatarInputRef = useRef(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarError, setAvatarError] = useState('');
  const [cropSession, setCropSession] = useState(null); // { src, failed } | null

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [usernameSuggestions, setUsernameSuggestions] = useState([]);

  const cleanedUsername = username
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');

  const hasTextFields =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    cleanedUsername.length > 0;

  const validateAvatarFile = (file) => {
    const isValidType =
      ALLOWED_MIME_TYPES.has(file.type) ||
      (!file.type && ALLOWED_EXTENSIONS.test(file.name));

    if (!isValidType) {
      const msg = 'Invalid file format. Please use a PNG or JPG under 5MB.';
      setAvatarError(msg);
      return msg;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      const msg =
        'This file is too large. Please use a PNG or JPG under 5MB.';
      setAvatarError(msg);
      return msg;
    }

    setAvatarError('');
    return null;
  };

  const checkUsernameTaken = (candidate) => {
    if (takenUsernames instanceof Set) {
      return takenUsernames.has(candidate);
    }
    return Array.isArray(takenUsernames) && takenUsernames.includes(candidate);
  };

  const handleUsernameBlur = () => {
    if (!cleanedUsername) return;
    if (checkUsernameTaken(cleanedUsername)) {
      const takenSet =
        takenUsernames instanceof Set
          ? takenUsernames
          : new Set(takenUsernames);
      setFieldErrors((prev) => ({
        ...prev,
        username: 'This username is already taken.',
      }));
      setUsernameSuggestions(
        buildUsernameSuggestions(firstName, lastName, cleanedUsername, takenSet)
      );
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!hasTextFields) return;

    const nextErrors = {};
    let suggestions = [];

    if (!firstName.trim()) {
      nextErrors.firstName = 'First name is required.';
    }
    if (!lastName.trim()) {
      nextErrors.lastName = 'Last name is required.';
    }
    if (!USERNAME_PATTERN.test(cleanedUsername)) {
      nextErrors.username =
        'Use 3–30 characters (letters, numbers, ".", "_", or "-").';
    } else if (checkUsernameTaken(cleanedUsername)) {
      const takenSet =
        takenUsernames instanceof Set
          ? takenUsernames
          : new Set(takenUsernames);
      nextErrors.username = 'This username is already taken.';
      suggestions = buildUsernameSuggestions(
        firstName,
        lastName,
        cleanedUsername,
        takenSet
      );
    }

    setFieldErrors(nextErrors);
    setUsernameSuggestions(suggestions);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!avatarPreview) {
      setAvatarError((prev) => prev || 'A profile photo is required');
      return;
    }

    if (avatarError) {
      return;
    }

    try {
      await onComplete?.({
        avatar: avatarPreview,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: cleanedUsername,
      });
    } catch (error) {
      const takenSet =
        takenUsernames instanceof Set
          ? takenUsernames
          : new Set(takenUsernames);
      setFieldErrors({
        username: error?.message || 'This username is already taken.',
      });
      setUsernameSuggestions(
        buildUsernameSuggestions(firstName, lastName, cleanedUsername, takenSet)
      );
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="sm"
        padding="none"
        radius="md"
        backdrop="frosted"
        topOffset={222}
        closeOnBackdrop={!cropSession}
        closeOnEscape={!cropSession}
        ariaLabelledBy={titleId}
        className="shadow-[0px_4px_16px_rgba(0,0,0,0.06)]"
      >
        <div className="w-full flex flex-col items-center px-6 py-10 sm:px-10 sm:py-12 gap-6">
          <h2
            id={titleId}
            className="font-sans font-bold text-[28px] leading-8.5 text-center text-[#353241] m-0"
          >
            Complete your profile
          </h2>

          <p className="font-sans font-normal text-[14px] leading-4.25 text-center text-[#5F5F69] m-0">
            This is how fans will see you.
          </p>

          <div className="flex flex-col items-center gap-1.5">
            <AvatarUpload
              inputRef={avatarInputRef}
              size={cropSession ? 'xs' : 'md'}
              value={avatarPreview}
              hideBadge={Boolean(avatarPreview)}
              error={Boolean(avatarError)}
              onValidateFile={validateAvatarFile}
              onFileError={() => setCropSession({ src: null, failed: true })}
              onFileSelect={(dataUrl) => {
                setAvatarError('');
                setCropSession({ src: dataUrl, failed: false });
              }}
            />

            {avatarPreview && !cropSession && (
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                className="font-sans font-medium text-[13px] leading-4 text-[#5F5F69] hover:text-[#353241] transition-colors cursor-pointer bg-transparent border-0 p-0"
              >
                Replace Photo
              </button>
            )}
          </div>

          {avatarError && (
            <div
              role="alert"
              className="flex flex-row items-center justify-center gap-1.5 text-center"
            >
              <WarningIcon className="w-4 h-4 shrink-0" />
              <span className="font-sans font-normal text-[12px] leading-3.75 text-[#9C2226]">
                {avatarError}
              </span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full self-stretch flex flex-col items-center gap-6"
          >
            <div className="w-full self-stretch flex flex-row items-start gap-3">
              <Input
                label="First Name"
                labelVariant="compact"
                fontFamily="inter"
                placeholder="First name"
                autoComplete="given-name"
                value={firstName}
                error={fieldErrors.firstName}
                onChange={(event) => {
                  setFirstName(event.target.value);
                  if (fieldErrors.firstName) {
                    setFieldErrors((prev) => ({ ...prev, firstName: '' }));
                  }
                }}
                className="flex-1 min-w-0"
              />
              <Input
                label="Last Name"
                labelVariant="compact"
                fontFamily="inter"
                placeholder="Last name"
                autoComplete="family-name"
                value={lastName}
                error={fieldErrors.lastName}
                onChange={(event) => {
                  setLastName(event.target.value);
                  if (fieldErrors.lastName) {
                    setFieldErrors((prev) => ({ ...prev, lastName: '' }));
                  }
                }}
                className="flex-1 min-w-0"
              />
            </div>

            <Input
              label="Username"
              labelVariant="compact"
              fontFamily="inter"
              placeholder="Choose a username"
              autoComplete="username"
              value={username}
              error={fieldErrors.username}
              onBlur={handleUsernameBlur}
              onChange={(event) => {
                setUsername(event.target.value);
                if (fieldErrors.username) {
                  setFieldErrors((prev) => ({ ...prev, username: '' }));
                  setUsernameSuggestions([]);
                }
              }}
              footer={
                usernameSuggestions.length > 0 && (
                  <div className="flex flex-row flex-wrap items-center gap-2">
                    <span className="font-sans font-normal text-[12px] leading-3.75 text-[#73737A]">
                      Try:
                    </span>
                    {usernameSuggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setUsername(suggestion);
                          setFieldErrors((prev) => ({
                            ...prev,
                            username: '',
                          }));
                          setUsernameSuggestions([]);
                        }}
                        className="px-2.5 py-1 rounded-full bg-[#F2F2F5] hover:bg-[#E7E7EC] font-sans font-normal text-[12px] leading-3.75 text-[#17171C] border-0 cursor-pointer transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )
              }
            />

            <p className="font-sans font-normal text-[12px] leading-3.75 text-[#6C6C77] text-center m-0">
              creators.app/{cleanedUsername || 'username'}
            </p>

            <Button
              type="submit"
              variant="primary"
              color={avatarError ? 'muted' : 'dark'}
              size="lg"
              radius="md"
              fullWidth
              disabled={!hasTextFields}
              className="font-sans font-medium"
            >
              Continue
            </Button>
          </form>
        </div>
      </Modal>

      {cropSession && (
        <CropPhotoModal
          isOpen
          imageSrc={cropSession.src}
          initialFailed={cropSession.failed}
          onCancel={() => setCropSession(null)}
          onRetry={() => {
            setCropSession(null);
            avatarInputRef.current?.click();
          }}
          onSave={(croppedDataUrl) => {
            setAvatarPreview(croppedDataUrl);
            setAvatarError('');
            setCropSession(null);
          }}
        />
      )}
    </>
  );
}
