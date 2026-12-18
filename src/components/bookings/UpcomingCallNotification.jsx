import crossIcon from '../../assets/cross.png';
import phoneIcon from '../../assets/phone.png';

function VideoCameraIcon({ className = 'w-[14px] h-[14px] text-white' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <rect x="1.5" y="4" width="9" height="8" rx="1.6" fill="currentColor" />
      <path d="M11.5 6.4L14.75 4.75V11.25L11.5 9.6V6.4Z" fill="currentColor" />
    </svg>
  );
}

/**
 * C51 / C51b — Global top-right floating call notification ('upcoming' 10 min before, 'live' call started).
 */
export function UpcomingCallNotification({
  isOpen = false,
  call,
  variant = 'upcoming', // 'upcoming' (C51) | 'live' (C51b)
  eyebrow = 'STARTS IN 10 MIN',
  onRemindLater,
  onOpenLobby,
  onDismiss,
}) {
  if (!isOpen || !call) return null;

  const firstName = call.name.split(' ')[0];
  const isLive = variant === 'live';

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label={isLive ? `Live call with ${call.name}` : `Upcoming call with ${call.name}`}
      className="fixed top-6 right-6 z-40 box-border flex w-[calc(100%-2rem)] max-w-[360px] flex-col gap-3 rounded-[16px] border border-[#E2E0E6] bg-white p-4 shadow-[0px_12px_32px_rgba(0,0,0,0.18)]"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <span className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] font-sans text-[15px] leading-[20px] font-semibold text-[#353241]">
          {call.initial}
        </span>

        <div className="min-w-0 flex-1 flex flex-col gap-[3px]">
          <div className="flex items-center gap-1.5">
            {isLive && <span className="h-2 w-2 shrink-0 rounded-full bg-[#D94848]" />}
            <span
              className={`font-sans text-[11px] leading-[14px] font-semibold tracking-[0.4px] uppercase ${
                isLive ? 'text-[#BE2828]' : 'text-[#5F5F69]'
              }`}
            >
              {isLive ? 'LIVE NOW' : eyebrow}
            </span>
          </div>
          <p
            className={`font-sans text-[15px] leading-[20px] font-semibold text-[#18171D] ${
              isLive ? '' : 'truncate'
            }`}
          >
            {isLive
              ? `${firstName} is waiting — your call has started`
              : `Your call with ${firstName} is coming up`}
          </p>
          <p className="truncate font-sans text-[12px] leading-[16px] text-[#5F5F69]">
            {call.name} · {call.callType} · {call.duration}
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss call notification"
          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[#8A8A96] transition-colors hover:bg-[#F5F6F9] hover:text-[#353241]"
        >
          <img src={crossIcon} alt="" aria-hidden="true" className="h-[10px] w-[10px] opacity-60" />
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={isLive ? onDismiss : onRemindLater}
          className="inline-flex h-[35px] flex-1 items-center justify-center rounded-[10px] border border-[#E2E0E6] bg-white px-3.5 font-sans text-[13px] leading-[17px] font-semibold text-[#18171D] whitespace-nowrap transition-colors hover:bg-[#FAFAF8]"
        >
          {isLive ? 'Dismiss' : 'Remind me in 5 min'}
        </button>
        <button
          type="button"
          onClick={onOpenLobby}
          className={`inline-flex h-[35px] flex-1 items-center justify-center gap-2 rounded-[10px] px-3.5 font-sans text-[13px] leading-[17px] font-semibold text-white whitespace-nowrap transition-colors ${
            isLive
              ? 'bg-[#D94848] hover:bg-[#C33B3B]'
              : 'bg-[#18171D] hover:bg-[#2E2D36]'
          }`}
        >
          {call.callType === 'Voice' ? (
            <img
              src={phoneIcon}
              alt=""
              aria-hidden="true"
              className="h-[14px] w-[14px] object-contain brightness-0 invert"
            />
          ) : (
            <VideoCameraIcon className="h-[14px] w-[14px] text-white" />
          )}
          <span>{isLive ? 'Join now' : 'Open lobby'}</span>
        </button>
      </div>
    </aside>
  );
}
