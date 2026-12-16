import { useEffect, useId, useState } from 'react';
import appleImg from '../../assets/apple.png';
import backArrowImg from '../../assets/back-arrow.png';
import brandMarkImg from '../../assets/brand-mark.png';
import eyeImg from '../../assets/eye.png';
import googleImg from '../../assets/google.png';
import phoneImg from '../../assets/phone.png';
import {
  AvatarPlaceholder,
  Button,
  Divider,
  IdentifierBanner,
  Modal,
  OtpInput,
  Textfield,
} from '../ui';
import { MailIcon, OutlineWarningIcon } from '../icons/AuthIcons';

function PhoneAssetIcon({ className = 'w-[16px] h-[16px]' }) {
  return (
    <img
      src={phoneImg}
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}

const MODE_CONFIG = {
  email: {
    label: 'Email',
    type: 'email',
    placeholder: 'you@email.com',
    autoComplete: 'email',
    ctaText: 'Continue with Email',
    toggleText: 'Use Mobile Number',
    ToggleIcon: PhoneAssetIcon,
  },
  phone: {
    label: 'Mobile number',
    type: 'tel',
    placeholder: '+91 00000 00000',
    autoComplete: 'tel',
    ctaText: 'Send Code',
    toggleText: 'Use Email',
    ToggleIcon: MailIcon,
  },
};

const KNOWN_EXISTING_IDENTIFIERS = ['aanya@example.com'];
const OTP_RESEND_SECONDS = 30;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEAK_PASSWORD_MESSAGE =
  'Password must be 8+ characters and include a letter, a number, and a symbol.';

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function validateNewPassword(value) {
  const hasMinLength = value.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[^a-zA-Z0-9]/.test(value);
  if (!hasMinLength || !hasLetter || !hasNumber || !hasSymbol) {
    return WEAK_PASSWORD_MESSAGE;
  }
  return '';
}

/**
 * Reusable multi-step Sign In / Sign Up dialog covering:
 * - 3a: identify (email / phone + social auth)
 * - 3b: password (existing account + incorrect password error)
 * - 3b-recovery-1: reset password request
 * - 3b-recovery-2: check your inbox
 * - 3c: create password (new account + weak password error)
 * - 3e: OTP verification (phone)
 */
export function AuthModal({
  isOpen,
  onClose,
  title = 'Welcome to Creators.app',
  subtitle = 'Please sign in or sign up below.',
  initialMode = 'email',
  flow = 'auto', // 'auto' | 'existing' | 'new'
  logoSrc = brandMarkImg,
  onContinue,
  onLogin,
  onCreateAccount,
  onVerifyOtp,
  onResendOtp,
  onForgotPassword,
  onSendResetLink,
  onGoogleSignIn,
  onAppleSignIn,
}) {
  const titleId = useId();
  const fieldId = useId();
  const passwordId = useId();

  const [step, setStep] = useState('identify');
  const [mode, setMode] = useState(initialMode);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpSeconds, setOtpSeconds] = useState(OTP_RESEND_SECONDS);
  const [resent, setResent] = useState(false);
  const [fieldError, setFieldError] = useState('');

  useEffect(() => {
    if (step !== 'otp' || otpSeconds <= 0) return undefined;
    const timer = window.setInterval(() => {
      setOtpSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, otpSeconds]);

  const config = MODE_CONFIG[mode] ?? MODE_CONFIG.email;
  const { ToggleIcon } = config;
  const trimmedIdentifier = identifier.trim();
  const canContinue = trimmedIdentifier.length > 0;
  const canLogIn = password.length > 0;

  const newPasswordValidationError =
    step === 'create-password' && password.length > 0
      ? validateNewPassword(password)
      : '';
  const showWeakPasswordError =
    step === 'create-password' &&
    password.length > 0 &&
    (passwordTouched || Boolean(fieldError)) &&
    Boolean(newPasswordValidationError);
  const canCreateAccount =
    password.length > 0 && validateNewPassword(password) === '';

  const handleToggleMode = () => {
    setMode((prev) => (prev === 'email' ? 'phone' : 'email'));
    setIdentifier('');
    setFieldError('');
  };

  const handleIdentifySubmit = (event) => {
    event.preventDefault();
    if (!canContinue) return;

    if (mode === 'email' && !EMAIL_PATTERN.test(trimmedIdentifier)) {
      setFieldError('Please enter a valid email address.');
      return;
    }

    if (mode === 'phone' && !isValidPhone(trimmedIdentifier)) {
      setFieldError('Please enter a valid mobile number.');
      return;
    }

    setFieldError('');
    onContinue?.({ mode, value: trimmedIdentifier });

    if (mode === 'phone') {
      setOtp('');
      setOtpSeconds(OTP_RESEND_SECONDS);
      setStep('otp');
      return;
    }

    setPassword('');
    setPasswordTouched(false);
    setShowPassword(false);

    if (flow === 'existing') {
      setStep('password');
      return;
    }
    if (flow === 'new') {
      setStep('create-password');
      return;
    }

    const isExisting = KNOWN_EXISTING_IDENTIFIERS.includes(
      trimmedIdentifier.toLowerCase()
    );
    setStep(isExisting ? 'password' : 'create-password');
  };

  const handleBackToIdentify = () => {
    setPassword('');
    setPasswordTouched(false);
    setShowPassword(false);
    setOtp('');
    setResent(false);
    setFieldError('');
    setStep('identify');
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    if (!canLogIn) return;
    try {
      setFieldError('');
      await onLogin?.({ mode, value: trimmedIdentifier, password });
    } catch (error) {
      setFieldError(
        error?.message || 'Incorrect password. Try again or reset it.'
      );
    }
  };

  const handleCreateAccountSubmit = (event) => {
    event.preventDefault();
    const pwdError = validateNewPassword(password);
    if (pwdError) {
      setPasswordTouched(true);
      setFieldError(pwdError);
      return;
    }
    setFieldError('');
    onCreateAccount?.({ mode, value: trimmedIdentifier, password });
  };

  const handleOtpSubmit = async (event) => {
    event.preventDefault();
    if (otp.length !== 6) return;
    try {
      setFieldError('');
      await onVerifyOtp?.({ mode, value: trimmedIdentifier, code: otp });
    } catch (error) {
      setFieldError(
        error?.message || "That code didn't match. Try again."
      );
    }
  };

  const handleResendOtp = () => {
    setFieldError('');
    setOtpSeconds(OTP_RESEND_SECONDS);
    onResendOtp?.({ mode, value: trimmedIdentifier });
  };

  const handleOpenRecovery = () => {
    setResent(false);
    setFieldError('');
    onForgotPassword?.({ mode, value: trimmedIdentifier });
    setStep('recovery-request');
  };

  const handleSendReset = () => {
    setResent(false);
    onSendResetLink?.({ mode, value: trimmedIdentifier });
    setStep('recovery-sent');
  };

  const handleResendLink = () => {
    onSendResetLink?.({ mode, value: trimmedIdentifier });
    setResent(true);
  };

  const renderBackArrowButton = (onClick) => (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go back"
      className="inline-flex items-center justify-center w-[16px] h-[16px] opacity-75 hover:opacity-100 transition-opacity cursor-pointer bg-transparent border-0 p-0"
    >
      <img
        src={backArrowImg}
        alt=""
        aria-hidden="true"
        className="w-[12px] h-[10px] object-contain"
      />
    </button>
  );

  const renderPasswordVisibilityToggle = () => (
    <button
      type="button"
      onClick={() => setShowPassword((prev) => !prev)}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
      aria-pressed={showPassword}
      className={`inline-flex items-center justify-center p-1 cursor-pointer bg-transparent border-0 transition-opacity ${
        showPassword ? 'opacity-100' : 'opacity-70 hover:opacity-100'
      }`}
    >
      <img
        src={eyeImg}
        alt=""
        aria-hidden="true"
        className="w-[20px] h-[14px] object-contain"
      />
    </button>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      padding="none"
      radius="lg"
      backdrop={step === 'identify' ? 'lightBlur' : 'frosted'}
      ariaLabelledBy={titleId}
    >
      {step === 'identify' && (
        <div className="flex flex-col items-start w-full">
          {/* Section A */}
          <div
            className={`w-full self-stretch flex flex-col items-center px-6 pt-8 sm:px-[48px] sm:pt-[48px] gap-[24px] ${
              mode === 'email'
                ? 'pb-6 sm:pb-[32px]'
                : 'pb-8 sm:pb-[40px]'
            }`}
          >
            <AvatarPlaceholder
              src={logoSrc}
              alt={title}
              size="lg"
              shape="circle"
              variant="checkerboard"
            />

            <div className="w-full self-stretch flex flex-col items-start gap-[4px]">
              <h2
                id={titleId}
                className="w-full self-stretch font-geist font-semibold text-[20px] leading-[28px] text-center text-[#353241] m-0"
              >
                {title}
              </h2>
              <p className="w-full self-stretch font-geist font-normal text-[16px] leading-[24px] text-center text-[#5F5F69] m-0">
                {subtitle}
              </p>
            </div>

            <form
              onSubmit={handleIdentifySubmit}
              noValidate
              className="w-full self-stretch flex flex-col gap-[24px]"
            >
              <div className="w-full self-stretch flex flex-row justify-between items-center gap-2 min-h-[24px]">
                <label
                  htmlFor={fieldId}
                  className="font-geist font-semibold text-[16px] leading-[24px] text-[#353241]"
                >
                  {config.label}
                </label>

                <button
                  type="button"
                  onClick={handleToggleMode}
                  className="inline-flex flex-row items-center gap-[6px] h-[24px] font-geist font-semibold text-[16px] leading-[24px] text-[#5F5F69] hover:text-[#353241] transition-colors cursor-pointer bg-transparent border-0 p-0 whitespace-nowrap"
                >
                  <ToggleIcon className="w-[16px] h-[16px] text-[#353241]" />
                  <span>{config.toggleText}</span>
                </button>
              </div>

              <Textfield
                id={fieldId}
                type={config.type}
                placeholder={config.placeholder}
                autoComplete={config.autoComplete}
                error={Boolean(fieldError)}
                value={identifier}
                onChange={(event) => {
                  setIdentifier(event.target.value);
                  if (fieldError) setFieldError('');
                }}
              />

              {fieldError && (
                <p
                  role="alert"
                  className="w-full flex flex-row items-center gap-[6px] font-sans font-normal text-[12px] leading-[15px] text-[#DB332E] m-0"
                >
                  <OutlineWarningIcon className="w-[14px] h-[14px] text-[#353241] shrink-0" />
                  <span>{fieldError}</span>
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                color="dark"
                size="lg"
                radius="md"
                fullWidth
                disabled={!canContinue}
              >
                {config.ctaText}
              </Button>
            </form>
          </div>

          {mode === 'email' && (
            <>
              <Divider spacing="none" />

              {/* Section B */}
              <div className="w-full self-stretch flex flex-col items-start px-6 pt-6 pb-8 sm:px-[48px] sm:pt-[32px] sm:pb-[48px] gap-[12px]">
                <Button
                  variant="secondary"
                  color="subtle"
                  size="social"
                  radius="lg"
                  fullWidth
                  leftIcon={
                    <img
                      src={googleImg}
                      alt=""
                      aria-hidden="true"
                      className="w-[20px] h-[20px] object-contain"
                    />
                  }
                  onClick={onGoogleSignIn}
                >
                  Sign in with Google
                </Button>
                <Button
                  variant="secondary"
                  color="subtle"
                  size="social"
                  radius="lg"
                  fullWidth
                  leftIcon={
                    <img
                      src={appleImg}
                      alt=""
                      aria-hidden="true"
                      className="w-[20px] h-[20px] object-contain"
                    />
                  }
                  onClick={onAppleSignIn}
                >
                  Sign in with Apple
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {step === 'otp' && (
        <div className="w-full self-stretch flex flex-col items-start px-6 py-[40px] sm:p-[48px] gap-[24px]">
          {renderBackArrowButton(handleBackToIdentify)}

          <div className="w-full self-stretch flex flex-col items-start gap-[4px]">
            <h2
              id={titleId}
              className="w-full self-stretch font-geist font-medium text-[18px] leading-[28px] text-left text-[#353241] m-0"
            >
              Enter verification code
            </h2>
            <p className="w-full self-stretch font-geist font-normal text-[16px] leading-[24px] text-left text-[#5F5F69] m-0">
              We sent a 6-digit code to {trimmedIdentifier}.
            </p>
          </div>

          <form
            onSubmit={handleOtpSubmit}
            className="w-full self-stretch flex flex-col gap-[24px]"
          >
            <OtpInput
              length={6}
              value={otp}
              error={Boolean(fieldError)}
              onChange={(nextOtp) => {
                setOtp(nextOtp);
                if (fieldError) setFieldError('');
              }}
              size="md"
            />

            {fieldError && (
              <p
                role="alert"
                className="w-full flex flex-row items-center gap-[6px] font-sans font-normal text-[12px] leading-[15px] text-[#DB332E] m-0"
              >
                <OutlineWarningIcon className="w-[14px] h-[14px] text-[#353241] shrink-0" />
                <span>{fieldError}</span>
              </p>
            )}

            <div className="w-full self-stretch flex flex-row justify-center items-start gap-[4px] h-[16px]">
              <span className="font-geist font-normal text-[12px] leading-[16px] text-[#5F5F69]">
                Didn&apos;t get a code?
              </span>
              {otpSeconds > 0 ? (
                <span className="font-geist font-normal text-[12px] leading-[16px] text-[#353241] tabular-nums">
                  Resend in 00:{String(otpSeconds).padStart(2, '0')}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="font-geist font-medium text-[12px] leading-[16px] text-[#353241] underline hover:opacity-75 cursor-pointer bg-transparent border-0 p-0"
                >
                  Resend code
                </button>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              color="dark"
              size="lg"
              radius="md"
              fullWidth
              disabled={otp.length !== 6}
            >
              Verify
            </Button>
          </form>
        </div>
      )}

      {step === 'password' && (
        <div className="w-full self-stretch flex flex-col items-start px-6 py-[42px] sm:px-[48px] sm:py-[48px] gap-[24px]">
          {renderBackArrowButton(handleBackToIdentify)}

          <IdentifierBanner
            value={trimmedIdentifier}
            actionLabel="Edit"
            onAction={handleBackToIdentify}
            size="lg"
            variant="subtle"
          />

          <div className="w-full self-stretch flex flex-col items-start gap-[4px]">
            <h2
              id={titleId}
              className="w-full self-stretch font-geist font-semibold text-[20px] leading-[28px] text-left text-[#353241] m-0"
            >
              Enter your password
            </h2>
            <p className="w-full self-stretch font-geist font-normal text-[16px] leading-[24px] text-left text-[#5F5F69] m-0">
              Welcome back! Enter your password to continue.
            </p>
          </div>

          <form
            onSubmit={handlePasswordSubmit}
            className="w-full self-stretch flex flex-col gap-[24px]"
          >
            <div className="w-full self-stretch flex flex-col gap-[12px]">
              <Textfield
                id={passwordId}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                autoComplete="current-password"
                error={Boolean(fieldError)}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (fieldError) setFieldError('');
                }}
                rightAdornment={renderPasswordVisibilityToggle()}
              />

              {fieldError && (
                <p
                  role="alert"
                  className="w-full flex flex-row items-center gap-[6px] font-sans font-normal text-[12px] leading-[15px] text-[#DB332E] m-0"
                >
                  <OutlineWarningIcon className="w-[14px] h-[14px] text-[#353241] shrink-0" />
                  <span>{fieldError}</span>
                </p>
              )}

              <div className="w-full flex justify-end">
                <button
                  type="button"
                  onClick={handleOpenRecovery}
                  className="font-geist font-semibold text-[14px] leading-[20px] text-[#353241] hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              color="dark"
              size="lg"
              radius="md"
              fullWidth
              disabled={!canLogIn}
            >
              Log In
            </Button>
          </form>
        </div>
      )}

      {step === 'create-password' && (
        <div className="w-full self-stretch flex flex-col items-start px-6 py-[42px] sm:p-[48px] gap-[24px]">
          {renderBackArrowButton(handleBackToIdentify)}

          <IdentifierBanner
            value={trimmedIdentifier}
            actionLabel="Edit"
            onAction={handleBackToIdentify}
            size="lg"
            variant="subtle"
          />

          <div className="w-full self-stretch flex flex-col items-start gap-[4px]">
            <h2
              id={titleId}
              className="w-full self-stretch font-geist font-medium text-[18px] leading-[28px] text-left text-[#353241] m-0"
            >
              Create a password
            </h2>
            <p className="w-full self-stretch font-geist font-normal text-[16px] leading-[24px] text-left text-[#5F5F69] m-0">
              You&apos;re creating a new Creators.app account.
            </p>
          </div>

          <form
            onSubmit={handleCreateAccountSubmit}
            noValidate
            className="w-full self-stretch flex flex-col gap-[24px]"
          >
            <div className="w-full self-stretch flex flex-col gap-[12px]">
              <Textfield
                id={passwordId}
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                autoComplete="new-password"
                error={showWeakPasswordError}
                value={password}
                onBlur={() => {
                  if (password.length > 0) {
                    setPasswordTouched(true);
                  }
                }}
                onChange={(event) => {
                  const next = event.target.value;
                  setPassword(next);
                  if (next.length === 0) {
                    setPasswordTouched(false);
                    setFieldError('');
                  } else if (fieldError) {
                    setFieldError('');
                  }
                }}
                rightAdornment={renderPasswordVisibilityToggle()}
              />

              {showWeakPasswordError ? (
                <p
                  role="alert"
                  className="w-full flex flex-row items-center gap-[6px] font-sans font-normal text-[12px] leading-[15px] text-[#DB332E] m-0"
                >
                  <OutlineWarningIcon className="w-[14px] h-[14px] text-[#353241] shrink-0" />
                  <span>{newPasswordValidationError}</span>
                </p>
              ) : (
                <p className="w-full font-sans font-normal text-[12px] leading-[15px] text-[#6C6C77] m-0">
                  Use 8+ characters with a mix of letters, numbers &amp; symbols.
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              color="dark"
              size="lg"
              radius="md"
              fullWidth
              disabled={!canCreateAccount}
            >
              Create Account
            </Button>
          </form>
        </div>
      )}

      {step === 'recovery-request' && (
        <div className="w-full self-stretch flex flex-col items-start px-6 py-[40px] sm:p-[48px] gap-[24px]">
          {renderBackArrowButton(() => {
            setFieldError('');
            setStep('password');
          })}

          <IdentifierBanner
            value={trimmedIdentifier}
            actionLabel="Edit"
            onAction={handleBackToIdentify}
            size="lg"
            variant="subtle"
          />

          <div className="w-full self-stretch flex flex-col items-start gap-[4px]">
            <h2
              id={titleId}
              className="w-full self-stretch font-geist font-medium text-[18px] leading-[28px] text-left text-[#353241] m-0"
            >
              Reset your password
            </h2>
            <p className="w-full self-stretch font-geist font-normal text-[16px] leading-[24px] text-left text-[#5F5F69] m-0">
              We&apos;ll send a reset link to the{' '}
              {mode === 'phone' ? 'mobile number' : 'email'} above.
            </p>
          </div>

          <Button
            variant="primary"
            color="dark"
            size="lg"
            radius="md"
            fullWidth
            onClick={handleSendReset}
          >
            Send Reset Link
          </Button>
        </div>
      )}

      {step === 'recovery-sent' && (
        <div className="w-full self-stretch flex flex-col items-start px-6 py-[40px] sm:p-[48px] gap-[24px]">
          {renderBackArrowButton(() => setStep('recovery-request'))}

          <IdentifierBanner
            value={trimmedIdentifier}
            actionLabel="Edit"
            onAction={handleBackToIdentify}
            size="lg"
            variant="subtle"
          />

          <div className="w-full self-stretch flex flex-col items-start gap-[4px]">
            <h2
              id={titleId}
              className="w-full self-stretch font-geist font-medium text-[18px] leading-[28px] text-left text-[#353241] m-0"
            >
              Check your inbox
            </h2>
            <p className="w-full self-stretch font-geist font-normal text-[16px] leading-[24px] text-left text-[#5F5F69] m-0">
              We&apos;ve sent a password reset link to {trimmedIdentifier}.
            </p>
          </div>

          <Button
            variant="primary"
            color="dark"
            size="lg"
            radius="md"
            fullWidth
            onClick={() => {
              setFieldError('');
              setStep('password');
            }}
          >
            Back to Log In
          </Button>

          <p className="font-sans font-normal text-[13px] leading-[16px] text-[#6C6C77] m-0">
            Didn&apos;t get it?{' '}
            <button
              type="button"
              onClick={handleResendLink}
              className="font-sans font-normal text-[13px] leading-[16px] text-[#6C6C77] hover:text-[#18171D] underline cursor-pointer bg-transparent border-0 p-0"
            >
              {resent ? 'Resent link ✓' : 'Resend link'}
            </button>
          </p>
        </div>
      )}
    </Modal>
  );
}
