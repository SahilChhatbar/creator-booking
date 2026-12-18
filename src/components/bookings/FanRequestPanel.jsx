import { useEffect } from 'react';
import calendarIcon from '../../assets/calendar.png';
import crossIcon from '../../assets/cross.png';
import phoneIcon from '../../assets/phone.png';
import walletIcon from '../../assets/wallet.png';

function VideoCameraIcon({ className = 'w-[15px] h-[15px] text-[#353241]' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <rect x="1.5" y="4" width="9" height="8" rx="1.6" fill="currentColor" />
      <path d="M11.5 6.4L14.75 4.75V11.25L11.5 9.6V6.4Z" fill="currentColor" />
    </svg>
  );
}

function ClockIcon({ className = 'w-[11px] h-[11px] text-[#B06810]' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 4.75V8.25L10.25 9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * C23 — Fan request details side panel (`500px` right slide-over drawer).
 */
export function FanRequestPanel({
  request,
  onClose,
  onDecline,
  onAccept,
}) {
  useEffect(() => {
    if (!request) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [request, onClose]);

  if (!request) return null;

  const firstName = request.name.split(' ')[0];

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[#18171D]/[0.22]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Request details from ${request.name}`}
        className="flex h-full w-full max-w-[500px] flex-col gap-5 overflow-y-auto bg-white p-7 shadow-[-8px_0px_32px_rgba(0,0,0,0.16)] sm:rounded-l-[16px]"
      >
        {/* Head */}
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] font-sans text-[20px] leading-[26px] font-semibold text-[#353241]">
            {request.initial}
          </span>

          <div className="min-w-0 flex-1">
            <h2 className="font-sans text-[19px] leading-[25px] font-semibold text-[#18171D]">
              {request.name}
            </h2>
            <p className="mt-1 font-sans text-[13px] leading-[17px] text-[#5F5F69]">
              {request.panelSubtitle || request.subtitle}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {request.historyBadge && (
                <span className="inline-flex items-center rounded-full bg-[#F5F6F9] px-2.5 py-1 font-sans text-[11px] leading-[14px] font-medium text-[#353241]">
                  {request.historyBadge}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E5] px-2.5 py-1 font-sans text-[11px] leading-[14px] font-medium text-[#B06810]">
                <ClockIcon />
                <span>{request.respondIn}</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#5F5F69] transition-colors hover:bg-[#F5F6F9]"
          >
            <img src={crossIcon} alt="" aria-hidden="true" className="h-[11px] w-[11px] object-contain" />
          </button>
        </div>

        {/* Divider */}
        <div className="h-px w-full shrink-0 bg-[#E2E0E6]" />

        {/* Details */}
        <div className="flex flex-col gap-3.5">
          {/* Call */}
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F5F6F9]">
              {request.callType === 'Voice' ? (
                <img
                  src={phoneIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-[15px] w-[15px] object-contain"
                />
              ) : (
                <VideoCameraIcon className="h-[15px] w-[15px] text-[#353241]" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-sans text-[12px] leading-[16px] text-[#5F5F69]">Call</p>
              <p className="mt-0.5 font-sans text-[14px] leading-[18px] font-semibold text-[#18171D]">
                {request.callType} call · {request.duration}
              </p>
            </div>
          </div>

          {/* When */}
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F5F6F9]">
              <img
                src={calendarIcon}
                alt=""
                aria-hidden="true"
                className="h-[15px] w-[15px] object-contain"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-sans text-[12px] leading-[16px] text-[#5F5F69]">When</p>
              <p className="mt-0.5 font-sans text-[14px] leading-[18px] font-semibold text-[#18171D]">
                {request.when} IST
              </p>
              {request.slotConflict && (
                <p className="mt-0.5 font-sans text-[12px] leading-[17px] text-[#8A8A96]">
                  1 other request for this time — the first one you accept gets the slot
                </p>
              )}
            </div>
          </div>

          {/* Payment */}
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F5F6F9]">
              <img
                src={walletIcon}
                alt=""
                aria-hidden="true"
                className="h-[15px] w-[15px] object-contain"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-sans text-[12px] leading-[16px] text-[#5F5F69]">Payment</p>
              <p className="mt-0.5 font-sans text-[14px] leading-[18px] font-semibold text-[#18171D]">
                {request.price} paid
              </p>
              <p className="mt-0.5 font-sans text-[12px] leading-[17px] text-[#8A8A96]">
                Held safely until you accept. Refunded to {firstName} automatically if you decline.
              </p>
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5 rounded-[12px] bg-[#F5F6F9] px-4 py-3.5">
          <p className="font-sans text-[12px] leading-[16px] font-semibold text-[#5F5F69]">
            Message from {firstName}
          </p>
          <p className="font-sans text-[14px] leading-[21px] text-[#353241]">
            &ldquo;{request.note}&rdquo;
          </p>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-[#E2E0E6] pt-4">
          <button
            type="button"
            onClick={() => onDecline(request)}
            className="inline-flex h-[42px] items-center justify-center rounded-[10px] border border-[#D94848] bg-white px-[18px] font-sans text-[14px] leading-[18px] font-semibold text-[#D94848] transition-colors hover:bg-[#FFF5F5]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAccept(request)}
            className="inline-flex h-[40px] items-center justify-center rounded-[10px] bg-[#18171D] px-[18px] font-sans text-[14px] leading-[18px] font-semibold text-white transition-colors hover:bg-[#2E2D36]"
          >
            Accept
          </button>
        </div>
      </aside>
    </div>
  );
}
