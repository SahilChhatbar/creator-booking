import { useEffect, useRef, useState } from 'react';
import calendarIcon from '../../assets/calendar.png';
import crossIcon from '../../assets/cross.png';
import dropTriangleIcon from '../../assets/drop-triangle.png';
import phoneIcon from '../../assets/phone.png';
import { Modal, Toast } from '../ui';
import { DeclineRequestModal } from './DeclineRequestModal';
import { FanRequestPanel } from './FanRequestPanel';

const STAT_CARDS = [
  { id: 'streams', label: 'Total live streams', value: '1,000', delta: '+12 from last week' },
  { id: 'video', label: 'Total video calls', value: '1,000', delta: '+12 from last week' },
  { id: 'audio', label: 'Total audio calls', value: '1,000', delta: '+12 from last week' },
  { id: 'bookings', label: 'Total bookings', value: '1,000', delta: '+12 from last week' },
];

const INITIAL_REQUESTS = [
  {
    id: 'req-priya',
    initial: 'P',
    name: 'Priya Sharma',
    possessivePronoun: 'her',
    callType: 'Video',
    duration: '30 min',
    subtitle: '@priya.wellness · First-time booking',
    panelSubtitle: '@priya.wellness · Fan since Aug 2026',
    historyBadge: 'First-time booking',
    price: '₹1,500',
    respondIn: 'Respond in 22h',
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    slotConflict: '1 other request for this time · the first one you accept gets the slot',
    dayLabel: 'THU',
    dayNum: '8',
    timeRange: '4:00 – 4:30 PM',
    note: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: 'req-rohan',
    initial: 'R',
    name: 'Rohan Mehta',
    possessivePronoun: 'his',
    callType: 'Voice',
    duration: '15 min',
    subtitle: '@rohan.lifts · Booked 2 calls before',
    panelSubtitle: '@rohan.lifts · Fan since May 2026',
    historyBadge: 'Booked 2 calls before',
    price: '₹800',
    respondIn: 'Respond in 40h',
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    dayLabel: 'FRI',
    dayNum: '9',
    timeRange: '11:00 – 11:15 AM',
    note: 'Quick fitness Q&A, following up on your last reel.',
  },
];

const INITIAL_UPCOMING = [
  {
    id: 'up-kabir',
    dayLabel: 'TODAY',
    dayNum: '5',
    isToday: true,
    initial: 'K',
    name: 'Kabir Singh',
    timeRange: '4:00 – 4:30 PM',
    callType: 'Video',
    duration: '30 min',
    price: '₹1,500',
    startsIn: 'Starts in 8 min',
    joinOpen: true,
    note: 'Looking forward to feedback on my creator portfolio and brand pitch deck.',
  },
  {
    id: 'up-ananya',
    dayLabel: 'WED',
    dayNum: '7',
    isToday: false,
    initial: 'A',
    name: 'Ananya Rao',
    timeRange: '6:00 – 6:15 PM',
    callType: 'Voice',
    duration: '15 min',
    price: '₹800',
    joinOpen: false,
    note: 'Want to discuss content cadence and camera gear recommendations.',
  },
  {
    id: 'up-meera',
    dayLabel: 'SAT',
    dayNum: '10',
    isToday: false,
    initial: 'M',
    name: 'Meera Iyer',
    timeRange: '12:00 – 12:30 PM',
    callType: 'Video',
    duration: '30 min',
    price: '₹1,500',
    joinOpen: false,
    note: 'Collaborating on a skincare shoot next month.',
  },
];

const PAST_CALLS = [
  {
    id: 'past-1',
    dayLabel: 'MON',
    dayNum: '28',
    initial: 'S',
    name: 'Siddharth Nair',
    timeRange: '5:00 – 5:30 PM · Video · 30 min · ₹1,500',
    status: 'Completed',
  },
  {
    id: 'past-2',
    dayLabel: 'SAT',
    dayNum: '26',
    initial: 'N',
    name: 'Neha Verma',
    timeRange: '2:00 – 2:15 PM · Voice · 15 min · ₹800',
    status: 'Completed',
  },
];

function BroadcastIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="1.5" stroke="#613584" strokeWidth="1.25" />
      <path d="M5.25 10.75a4 4 0 0 1 0-5.5M10.75 5.25a4 4 0 0 1 0 5.5" stroke="#613584" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M3.25 12.75a6.8 6.8 0 0 1 0-9.5M12.75 3.25a6.8 6.8 0 0 1 0 9.5" stroke="#613584" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 11.5L6.25 7.25L9 10L14 5M14 5H10.5M14 5V8.5"
        stroke="#339933"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VideoCameraIcon({ className = 'w-3 h-3 text-[#353241]' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <rect x="1.5" y="4" width="9" height="8" rx="1.6" fill="currentColor" />
      <path d="M11.5 6.4L14.75 4.75V11.25L11.5 9.6V6.4Z" fill="currentColor" />
    </svg>
  );
}

function ClockIcon({ className = 'w-3 h-3 text-[#B06810]' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.75V8.25L10.25 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M8 1.5L9.45 5.55L13.5 7L9.45 8.45L8 12.5L6.55 8.45L2.5 7L6.55 5.55L8 1.5Z"
        fill="#18171D"
      />
      <path
        d="M12.75 10.5L13.4 12.1L15 12.75L13.4 13.4L12.75 15L12.1 13.4L10.5 12.75L12.1 12.1L12.75 10.5Z"
        fill="#18171D"
      />
    </svg>
  );
}

function CallTypeIcon({ type, className = 'w-3 h-3 text-[#5F5F69]' }) {
  if (type === 'Voice') {
    return (
      <img
        src={phoneIcon}
        alt=""
        aria-hidden="true"
        className={`${className} object-contain`}
      />
    );
  }
  return <VideoCameraIcon className={className} />;
}

/**
 * C48 — Bookings status dashboard with stats, pending requests, upcoming calls, and join window.
 */
export function BookingsDashboardScreen({
  onManageAvailability,
  onViewBrands,
  callPhase: controlledCallPhase,
  onCycleCallPhase,
  pendingLobbyCallId = null,
  onClearPendingLobby,
  onLobbyOpened,
  onUpcomingChange,
}) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [upcoming, setUpcoming] = useState(INITIAL_UPCOMING);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [decliningRequest, setDecliningRequest] = useState(null);
  const [showPastCalls, setShowPastCalls] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [selectedCall, setSelectedCall] = useState(null);
  const [lobbyCall, setLobbyCall] = useState(null);
  const [confirmCancelAllOpen, setConfirmCancelAllOpen] = useState(false);
  const [localCallPhase, setLocalCallPhase] = useState('scheduled'); // 'scheduled' (C1) | 'window' (C48) | 'live' (C50)
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const callPhase = controlledCallPhase ?? localCallPhase;
  const isWindowOpen = callPhase === 'window' || callPhase === 'live';
  const isCallLive = callPhase === 'live';

  useEffect(() => {
    if (controlledCallPhase !== undefined) {
      return () => {
        if (toastTimerRef.current) {
          window.clearTimeout(toastTimerRef.current);
        }
      };
    }
    const windowTimer = window.setTimeout(() => {
      setLocalCallPhase((prev) => (prev === 'scheduled' ? 'window' : prev));
    }, 5000);
    const liveTimer = window.setTimeout(() => {
      setLocalCallPhase((prev) => (prev === 'window' ? 'live' : prev));
    }, 11000);
    return () => {
      window.clearTimeout(windowTimer);
      window.clearTimeout(liveTimer);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [controlledCallPhase]);

  const cycleCallPhase = () => {
    if (onCycleCallPhase) {
      onCycleCallPhase();
      return;
    }
    setLocalCallPhase((prev) =>
      prev === 'scheduled' ? 'window' : prev === 'window' ? 'live' : 'scheduled',
    );
  };

  const showToast = (message, { actionLabel = '', onAction = null, duration = 2800 } = {}) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, actionLabel, onAction });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, duration);
  };

  const handleAcceptRequest = (req) => {
    setRequests((prev) => prev.filter((item) => item.id !== req.id));
    setSelectedRequest((current) => (current?.id === req.id ? null : current));
    setUpcoming((prev) => [
      ...prev,
      {
        id: `up-${req.id}`,
        dayLabel: req.dayLabel,
        dayNum: req.dayNum,
        isToday: false,
        initial: req.initial,
        name: req.name,
        timeRange: req.timeRange,
        callType: req.callType,
        duration: req.duration,
        price: req.price,
        joinOpen: false,
        note: req.note,
      },
    ]);
    showToast(`Accepted ${req.name}'s ${req.callType.toLowerCase()} call`);
  };

  const handleDeclineRequest = (req) => {
    setDecliningRequest(req);
  };

  const handleConfirmDeclineRequest = (req) => {
    const declinedIndex = requests.findIndex((item) => item.id === req.id);
    setRequests((prev) => prev.filter((item) => item.id !== req.id));
    setSelectedRequest((current) => (current?.id === req.id ? null : current));
    setDecliningRequest(null);
    const firstName = req.name.split(' ')[0];
    showToast(`Request declined · ${firstName} is refunded ${req.price}`, {
      actionLabel: 'Undo',
      duration: 6000,
      onAction: () => {
        setRequests((prev) => {
          if (prev.some((item) => item.id === req.id)) return prev;
          const next = [...prev];
          const insertAt =
            declinedIndex >= 0 && declinedIndex <= next.length
              ? declinedIndex
              : next.length;
          next.splice(insertAt, 0, req);
          return next;
        });
        showToast(`Restored ${firstName}’s request`);
      },
    });
  };

  const activeLobbyCall =
    lobbyCall ||
    (pendingLobbyCallId
      ? upcoming.find((item) => item.id === pendingLobbyCallId) ?? null
      : null);

  const openLobby = (call) => {
    setLobbyCall(call);
    onLobbyOpened?.(call);
  };

  const closeLobby = () => {
    setLobbyCall(null);
    onClearPendingLobby?.();
  };

  const handleCancelUpcoming = (call) => {
    setOpenMenuId(null);
    const nextUpcoming = upcoming.filter((item) => item.id !== call.id);
    setUpcoming(nextUpcoming);
    onUpcomingChange?.(nextUpcoming);
    showToast(`Cancelled call with ${call.name}`);
  };

  const handleCancelAllUpcoming = () => {
    const previousUpcoming = upcoming;
    if (previousUpcoming.length === 0) return;
    const cancelledCount = previousUpcoming.length;
    setOpenMenuId(null);
    setSelectedCall(null);
    closeLobby();
    setConfirmCancelAllOpen(false);
    setUpcoming([]);
    onUpcomingChange?.([]);
    showToast(
      `Cancelled ${cancelledCount} upcoming ${cancelledCount === 1 ? 'call' : 'calls'} · Refunds issued`,
      {
        actionLabel: 'Undo',
        duration: 6000,
        onAction: () => {
          setUpcoming(previousUpcoming);
          onUpcomingChange?.(previousUpcoming);
          showToast(`Restored ${cancelledCount} upcoming ${cancelledCount === 1 ? 'call' : 'calls'}`);
        },
      },
    );
  };

  const nextCall = upcoming[0] || null;

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-7 px-7 pt-8 pb-14 lg:px-10">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-sans text-[24px] leading-[31px] font-semibold tracking-[-0.02em] text-[#18171D]">
              Bookings
            </h1>
            <p className="mt-1 font-sans text-[14px] leading-[18px] text-[#5F5F69]">
              Manage 1:1 call requests from fans and brands, and your upcoming calls.
            </p>
          </div>

          <button
            type="button"
            onClick={onManageAvailability}
            className="inline-flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#E2E0E6] bg-white px-[18px] font-sans text-[14px] leading-[18px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
          >
            <img
              src={calendarIcon}
              alt=""
              aria-hidden="true"
              className="h-[16px] w-[16px] object-contain"
            />
            <span>Manage availability &amp; Pricing</span>
          </button>
        </header>

        {/* Stats Row */}
        <div className="flex flex-col gap-6 border-b border-[#EDEDED] pb-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STAT_CARDS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col gap-4 rounded-[7px] border border-[#EDEDED] bg-white px-2.5 pt-2.5 pb-5"
              >
                <div className="flex items-start gap-2 rounded-[4px] bg-[#F5F5F5] p-2">
                  <span className="mt-0.5 inline-flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-[4px] bg-[#E5DEEB]">
                    <BroadcastIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[14px] leading-[20px] text-[#757575]">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 font-sans text-[18px] leading-[24px] font-semibold text-black">
                      {stat.value}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-0.5">
                  <TrendUpIcon />
                  <span className="font-sans text-[14px] leading-[20px] font-medium text-[#339933]">
                    {stat.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col items-start gap-6 xl:flex-row">
          {/* Left Column */}
          <div className="flex w-full min-w-0 flex-1 flex-col gap-6">
            {/* Past calls toggle */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setShowPastCalls((prev) => !prev)}
                className="inline-flex items-center gap-1 font-sans text-[13px] leading-[17px] font-medium text-[#353241] transition-colors hover:text-[#18171D]"
              >
                <span>{showPastCalls ? 'Hide past calls' : 'Past calls'}</span>
                <img
                  src={dropTriangleIcon}
                  alt=""
                  aria-hidden="true"
                  className={`h-[10px] w-[10px] object-contain transition-transform ${
                    showPastCalls ? 'rotate-0' : '-rotate-90'
                  }`}
                />
              </button>
            </div>

            {showPastCalls && (
              <section className="rounded-[14px] border border-[#E2E0E6] bg-[#FAFAF8] p-4">
                <h2 className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.6px] text-[#5F5F69] uppercase">
                  Past calls
                </h2>
                <div className="mt-3 divide-y divide-[#E2E0E6]">
                  {PAST_CALLS.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white font-sans text-[12px] font-semibold text-[#353241] border border-[#E2E0E6]">
                          {item.initial}
                        </span>
                        <div>
                          <p className="font-sans text-[13px] font-semibold text-[#18171D]">
                            {item.name}
                          </p>
                          <p className="font-sans text-[12px] text-[#5F5F69]">
                            {item.timeRange}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-white px-2.5 py-1 font-sans text-[11px] font-medium text-[#5F5F69] border border-[#E2E0E6]">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* NEEDS YOUR RESPONSE */}
            <section className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.6px] text-[#5F5F69] uppercase">
                    NEEDS YOUR RESPONSE
                  </h2>
                  <span className="inline-flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-[#F5F6F9] px-[7px] font-sans text-[11px] font-semibold text-[#18171D]">
                    {requests.length}
                  </span>
                </div>
                <span className="font-sans text-[12px] leading-[16px] text-[#8A8A96]">
                  Unanswered requests expire after 48h, or 2h before the call
                </span>
              </div>

              {requests.length === 0 ? (
                <div className="rounded-[14px] border border-[#E2E0E6] bg-[#FAFAF8] px-5 py-6 text-center font-sans text-[13px] text-[#5F5F69]">
                  You&apos;re all caught up — no pending call requests right now.
                </div>
              ) : (
                requests.map((req) => {
                  const isPanelOpen = selectedRequest?.id === req.id;
                  return (
                    <article
                      key={req.id}
                      className={`flex flex-col gap-3.5 rounded-[14px] bg-white p-5 transition-colors ${
                        isPanelOpen
                          ? 'border-2 border-[#18171D]'
                          : 'border border-[#E2E0E6]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] font-sans text-[13px] font-semibold text-[#353241]">
                          {req.initial}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-sans text-[15px] leading-[20px] font-semibold text-[#18171D]">
                              {req.name}
                            </h3>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-medium text-[#353241] border border-[#EFEFF2]">
                              <CallTypeIcon type={req.callType} className="h-[12px] w-[12px] text-[#353241]" />
                              <span>
                                {req.callType} · {req.duration}
                              </span>
                            </span>
                          </div>
                          <p className="mt-0.5 font-sans text-[13px] leading-[17px] text-[#5F5F69]">
                            {req.subtitle}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <span className="font-sans text-[15px] leading-[20px] font-semibold text-[#18171D]">
                            {req.price}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E5] px-2.5 py-1 font-sans text-[11px] leading-[14px] font-medium text-[#B06810]">
                            <ClockIcon className="h-[11px] w-[11px] text-[#B06810]" />
                            <span>{req.respondIn}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-1.5">
                          <img
                            src={calendarIcon}
                            alt=""
                            aria-hidden="true"
                            className="h-[14px] w-[14px] object-contain opacity-80"
                          />
                          <span className="font-sans text-[13px] leading-[17px] font-medium text-[#353241]">
                            {req.when}
                          </span>
                        </div>

                        {req.slotConflict && (
                          <div className="inline-flex w-fit items-center gap-1.5 rounded-[6px] bg-[#F5F6F9] px-2 py-1">
                            <ClockIcon className="h-[11px] w-[11px] shrink-0 text-[#353241]" />
                            <span className="font-sans text-[11px] leading-[14px] font-medium text-[#353241]">
                              {req.slotConflict}
                            </span>
                          </div>
                        )}

                        <p className="truncate font-sans text-[13px] leading-[19px] text-[#5F5F69]">
                          &ldquo;{req.note}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(req)}
                          className="inline-flex items-center gap-1 font-sans text-[13px] leading-[17px] font-medium text-[#353241] hover:text-[#18171D]"
                        >
                          <span>View details</span>
                          <img
                            src={dropTriangleIcon}
                            alt=""
                            aria-hidden="true"
                            className="h-[10px] w-[10px] -rotate-90 object-contain"
                          />
                        </button>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleDeclineRequest(req)}
                            className="inline-flex h-[35px] items-center justify-center rounded-[10px] border border-[#E2E0E6] bg-white px-[14px] font-sans text-[13px] leading-[17px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
                          >
                            Decline
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAcceptRequest(req)}
                            className="inline-flex h-[35px] items-center justify-center rounded-[10px] bg-[#18171D] px-[14px] font-sans text-[13px] leading-[17px] font-semibold text-white transition-colors hover:bg-[#2E2D36]"
                          >
                            Accept
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </section>

            {/* UPCOMING */}
            <section className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <h2 className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.6px] text-[#5F5F69] uppercase">
                  UPCOMING
                </h2>
                <span className="inline-flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-[#F5F6F9] px-[7px] font-sans text-[11px] font-semibold text-[#18171D]">
                  {upcoming.length}
                </span>
              </div>

              {upcoming.length === 0 ? (
                <div className="rounded-[14px] border border-[#E2E0E6] bg-[#FAFAF8] px-5 py-6 text-center font-sans text-[13px] text-[#5F5F69]">
                  No upcoming calls scheduled right now.
                </div>
              ) : (
                <div className="divide-y divide-[#E2E0E6] rounded-[14px] border border-[#E2E0E6] bg-white">
                  {upcoming.map((call) => (
                    <div
                      key={call.id}
                      className="flex flex-wrap items-center gap-4 px-5 py-4"
                    >
                      {/* Date Badge */}
                      <div
                        className={`flex h-[54px] w-[56px] shrink-0 flex-col items-center justify-center rounded-[10px] ${
                          call.isToday ? 'bg-[#18171D]' : 'bg-[#F5F6F9]'
                        }`}
                      >
                        <span
                          className={`font-sans text-[10px] leading-[13px] font-semibold tracking-[0.5px] ${
                            call.isToday ? 'text-[#C8C7D0]' : 'text-[#8A8A96]'
                          }`}
                        >
                          {call.dayLabel}
                        </span>
                        <span
                          className={`font-sans text-[18px] leading-[23px] font-semibold ${
                            call.isToday ? 'text-white' : 'text-[#18171D]'
                          }`}
                        >
                          {call.dayNum}
                        </span>
                      </div>

                      {/* Who + Info */}
                      <div className="flex min-w-[200px] flex-1 items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] font-sans text-[13px] font-semibold text-[#353241]">
                          {call.initial}
                        </span>
                        <div className="min-w-0">
                          <p className="font-sans text-[14px] leading-[18px] font-semibold text-[#18171D]">
                            {call.name}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 font-sans text-[13px] leading-[17px] text-[#5F5F69]">
                            <CallTypeIcon type={call.callType} className="h-[13px] w-[13px] shrink-0 text-[#5F5F69]" />
                            <span className="truncate">
                              {call.timeRange} · {call.callType} · {call.duration} · {call.price}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Status + Primary CTA + More */}
                      <div className="relative flex items-center gap-2.5">
                        {call.joinOpen && (
                          <button
                            type="button"
                            onClick={cycleCallPhase}
                            title="Cycle call status (2h 15m → 8 min → Live)"
                            className={`inline-flex h-[28px] items-center gap-1.5 rounded-full px-2.5 font-sans text-[12px] leading-[16px] font-medium transition-colors ${
                              isCallLive
                                ? 'bg-[#FFEBEB] text-[#BE2828]'
                                : isWindowOpen
                                  ? 'bg-[#EAFAF0] text-[#2E9260]'
                                  : 'bg-white text-[#353241]'
                            }`}
                          >
                            {isCallLive ? (
                              <>
                                <span className="h-[6px] w-[6px] rounded-full bg-[#D94848]" />
                                <span>Live</span>
                              </>
                            ) : isWindowOpen ? (
                              <>
                                <ClockIcon className="h-[12px] w-[12px] text-[#2E9260]" />
                                <span>{call.startsIn}</span>
                              </>
                            ) : (
                              <>
                                <ClockIcon className="h-[12px] w-[12px] text-[#353241]" />
                                <span>Starts in 2h 15m</span>
                              </>
                            )}
                          </button>
                        )}

                        {call.joinOpen ? (
                          isWindowOpen ? (
                            <button
                              type="button"
                              onClick={() => openLobby(call)}
                              className={`inline-flex h-[33px] items-center justify-center gap-2 rounded-[10px] px-3.5 font-sans text-[13px] leading-[17px] font-semibold text-white transition-colors ${
                                isCallLive
                                  ? 'bg-[#D94848] hover:bg-[#C33B3B]'
                                  : 'bg-[#18171D] hover:bg-[#2E2D36]'
                              }`}
                            >
                              <VideoCameraIcon className="h-[14px] w-[14px] text-white" />
                              <span>{isCallLive ? 'Join now' : 'Join'}</span>
                            </button>
                          ) : null
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedCall(call)}
                            className="inline-flex h-[35px] items-center justify-center rounded-[10px] border border-[#E2E0E6] bg-white px-3.5 font-sans text-[13px] leading-[17px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
                          >
                            Details
                          </button>
                        )}

                        <button
                          type="button"
                          aria-label={`More actions for ${call.name}`}
                          onClick={() =>
                            setOpenMenuId((current) =>
                              current === call.id ? null : call.id,
                            )
                          }
                          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[8px] font-sans text-[16px] font-bold text-[#353241] transition-colors hover:bg-[#F5F6F9]"
                        >
                          ⋯
                        </button>

                        {openMenuId === call.id && (
                          <div className="absolute top-[calc(100%+6px)] right-0 z-30 w-[160px] rounded-[10px] border border-[#E2E0E6] bg-white p-1.5 shadow-[0px_8px_24px_rgba(0,0,0,0.14)]">
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setSelectedCall(call);
                              }}
                              className="w-full rounded-[6px] px-2.5 py-1.5 text-left font-sans text-[13px] font-medium text-[#18171D] hover:bg-[#F5F6F9]"
                            >
                              View details
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCancelUpcoming(call)}
                              className="w-full rounded-[6px] px-2.5 py-1.5 text-left font-sans text-[13px] font-medium text-[#DB332E] hover:bg-[#FFF5F5]"
                            >
                              Cancel call
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {upcoming.length > 0 && (
                <div className="mt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setConfirmCancelAllOpen(true)}
                    className="inline-flex h-[49px] items-center justify-center rounded-[12px] border border-[#E2E0E6] bg-[#E5484D] p-[6px] transition-colors hover:bg-[#D43B40]"
                  >
                    <span className="inline-flex h-[35px] min-w-[186px] items-center justify-center rounded-[8px] px-2.5 font-sans text-[13px] leading-[17px] font-medium text-white">
                      Cancel all upcoming calls
                    </span>
                  </button>
                </div>
              )}
            </section>
          </div>

          {/* Right Column */}
          <div className="flex w-full shrink-0 flex-col gap-4 xl:w-[340px]">
            {/* Next Call Card */}
            {nextCall && (
              <section className="flex flex-col gap-3.5 rounded-[14px] bg-[#18171D] p-5 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#2E2D34] px-2.5 py-1 font-sans text-[11px] leading-[14px] font-medium text-[#C8C7D0]">
                    {nextCall.joinOpen && isCallLive ? 'Live now' : 'Next call'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (nextCall.joinOpen) cycleCallPhase();
                    }}
                    className="font-sans text-[12px] leading-[16px] font-medium text-[#C8C7D0] hover:text-white"
                  >
                    {nextCall.joinOpen
                      ? isCallLive
                        ? 'Started 2 min ago'
                        : isWindowOpen
                          ? 'in 8 min'
                          : 'in 2h 15m'
                      : `${nextCall.dayLabel} · ${nextCall.dayNum}`}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#2E2D34] font-sans text-[15px] font-semibold text-white">
                    {nextCall.initial}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-sans text-[15px] leading-[20px] font-semibold text-white">
                      {nextCall.name}
                    </p>
                    <p className="mt-0.5 truncate font-sans text-[12px] leading-[16px] text-[#C8C7D0]">
                      {nextCall.isToday ? 'Today' : `${nextCall.dayLabel} ${nextCall.dayNum}`} ·{' '}
                      {nextCall.timeRange.split('–')[0].trim()} · {nextCall.callType} · {nextCall.duration}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!nextCall.joinOpen) {
                      setSelectedCall(nextCall);
                    } else if (isWindowOpen) {
                      openLobby(nextCall);
                    } else {
                      showToast('Join window opens 10 minutes before the call at 3:50 PM');
                    }
                  }}
                  className={`inline-flex h-[35px] w-full items-center justify-center rounded-[10px] px-3.5 font-sans text-[13px] leading-[17px] font-semibold transition-colors ${
                    nextCall.joinOpen && isCallLive
                      ? 'bg-[#D94848] text-white hover:bg-[#C33B3B]'
                      : nextCall.joinOpen && isWindowOpen
                        ? 'bg-white text-[#18171D] hover:bg-[#F5F6F9]'
                        : nextCall.joinOpen
                          ? 'bg-[#2E2D34] text-[#C8C7D0] hover:bg-[#3A3942]'
                          : 'bg-white text-[#18171D] hover:bg-[#F5F6F9]'
                  }`}
                >
                  {nextCall.joinOpen
                    ? isCallLive
                      ? 'Join now'
                      : isWindowOpen
                        ? 'Join call'
                        : 'Opens at 3:50 PM'
                    : 'View details'}
                </button>

                <p className="font-sans text-[11px] leading-[15px] text-[#8A8A96]">
                  {nextCall.joinOpen
                    ? isCallLive
                      ? `${nextCall.name.split(' ')[0]} is waiting for you.`
                      : isWindowOpen
                        ? `Check your camera and mic in the lobby before ${nextCall.name.split(' ')[0]} joins.`
                        : 'You can join 10 minutes before the call.'
                    : `Call scheduled for ${nextCall.dayLabel} ${nextCall.dayNum}.`}
                </p>
              </section>
            )}

            {/* AI Banner */}
            <section className="flex items-center gap-3 rounded-[12px] border border-[#E2E0E6] bg-white px-4 py-3">
              <SparkleIcon />
              <p className="min-w-0 flex-1 font-sans text-[13px] leading-[17px] font-medium text-[#18171D]">
                Your AI agent spoke with 2 brands — Zomato and Lenskart
              </p>
              <button
                type="button"
                onClick={onViewBrands}
                className="inline-flex shrink-0 items-center gap-1 font-sans text-[13px] leading-[17px] font-semibold text-[#18171D] hover:underline"
              >
                <span>View all</span>
                <img
                  src={dropTriangleIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-[10px] w-[10px] -rotate-90 object-contain"
                />
              </button>
            </section>
          </div>
        </div>
      </div>

      {/* Call Details Modal */}
      <Modal
        isOpen={Boolean(selectedCall)}
        onClose={() => setSelectedCall(null)}
        size="sm"
        padding="none"
        radius="md"
        backdrop="scrimDark"
        ariaLabel="Call details"
        className="p-6"
      >
        {selectedCall && (
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-sans text-[18px] font-semibold text-[#18171D]">
                  {selectedCall.name}
                </h2>
                <p className="mt-0.5 font-sans text-[13px] text-[#5F5F69]">
                  {selectedCall.timeRange} · {selectedCall.callType} · {selectedCall.duration} · {selectedCall.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCall(null)}
                aria-label="Close details"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md hover:bg-[#F5F6F9]"
              >
                <img src={crossIcon} alt="" aria-hidden="true" className="h-[10px] w-[10px]" />
              </button>
            </div>
            <p className="rounded-[10px] bg-[#F5F6F9] px-3.5 py-3 font-sans text-[13px] leading-[19px] text-[#353241]">
              &ldquo;{selectedCall.note}&rdquo;
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const call = selectedCall;
                  setSelectedCall(null);
                  handleCancelUpcoming(call);
                }}
                className="h-[36px] rounded-[10px] border border-[#E2E0E6] bg-white px-4 font-sans text-[13px] font-semibold text-[#DB332E] hover:bg-[#FFF5F5]"
              >
                Cancel call
              </button>
              <button
                type="button"
                onClick={() => setSelectedCall(null)}
                className="h-[36px] rounded-[10px] bg-[#18171D] px-4 font-sans text-[13px] font-semibold text-white hover:bg-[#2E2D36]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Join Lobby Modal */}
      <Modal
        isOpen={Boolean(activeLobbyCall)}
        onClose={closeLobby}
        size="sm"
        padding="none"
        radius="md"
        backdrop="scrimDark"
        ariaLabel="Call lobby"
        className="p-6"
      >
        {activeLobbyCall && (
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-sans text-[11px] font-semibold ${
                    isCallLive
                      ? 'bg-[#FFEBEB] text-[#BE2828]'
                      : 'bg-[#EAFAF0] text-[#2E9260]'
                  }`}
                >
                  {isCallLive ? 'Live · Started 2 min ago' : activeLobbyCall.startsIn || 'Ready to join'}
                </span>
                <h2 className="mt-2 font-sans text-[18px] font-semibold text-[#18171D]">
                  {isCallLive
                    ? `${activeLobbyCall.name} is waiting in the call`
                    : `Ready to join ${activeLobbyCall.name}?`}
                </h2>
                <p className="mt-0.5 font-sans text-[13px] text-[#5F5F69]">
                  {activeLobbyCall.timeRange} · {activeLobbyCall.callType} · {activeLobbyCall.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLobby}
                aria-label="Close lobby"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md hover:bg-[#F5F6F9]"
              >
                <img src={crossIcon} alt="" aria-hidden="true" className="h-[10px] w-[10px]" />
              </button>
            </div>

            <div className="flex h-[150px] flex-col items-center justify-center gap-2 rounded-[12px] bg-[#18171D] text-white">
              <VideoCameraIcon className="h-6 w-6 text-white" />
              <p className="font-sans text-[13px] text-[#C8C7D0]">
                Camera and mic check passed
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={closeLobby}
                className="h-[38px] rounded-[10px] border border-[#E2E0E6] bg-white px-4 font-sans text-[13px] font-semibold text-[#18171D] hover:bg-[#FAFAF8]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const name = activeLobbyCall.name;
                  const typeLabel = activeLobbyCall.callType.toLowerCase();
                  closeLobby();
                  showToast(`Joined live ${typeLabel} room with ${name}`);
                }}
                className={`h-[38px] rounded-[10px] px-4 font-sans text-[13px] font-semibold text-white ${
                  isCallLive
                    ? 'bg-[#D94848] hover:bg-[#C33B3B]'
                    : 'bg-[#18171D] hover:bg-[#2E2D36]'
                }`}
              >
                {isCallLive ? 'Join now' : 'Enter call room'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      <FanRequestPanel
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onDecline={handleDeclineRequest}
        onAccept={handleAcceptRequest}
      />

      <DeclineRequestModal
        request={decliningRequest}
        onClose={() => setDecliningRequest(null)}
        onConfirmDecline={handleConfirmDeclineRequest}
      />

      <Modal
        isOpen={confirmCancelAllOpen}
        onClose={() => setConfirmCancelAllOpen(false)}
        size="sm"
        padding="none"
        radius="md"
        backdrop="scrimDark"
        ariaLabel="Cancel all upcoming calls"
        className="p-6"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-sans text-[18px] font-semibold text-[#18171D]">
                Cancel all {upcoming.length} upcoming {upcoming.length === 1 ? 'call' : 'calls'}?
              </h2>
              <p className="mt-1 font-sans text-[13px] leading-[19px] text-[#5F5F69]">
                Every fan will be refunded automatically and these time slots will open up again.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmCancelAllOpen(false)}
              aria-label="Close modal"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md hover:bg-[#F5F6F9]"
            >
              <img src={crossIcon} alt="" aria-hidden="true" className="h-[10px] w-[10px]" />
            </button>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setConfirmCancelAllOpen(false)}
              className="h-[38px] rounded-[10px] border border-[#E2E0E6] bg-white px-4 font-sans text-[13px] font-semibold text-[#18171D] hover:bg-[#FAFAF8]"
            >
              Keep calls
            </button>
            <button
              type="button"
              onClick={handleCancelAllUpcoming}
              className="h-[38px] rounded-[10px] bg-[#E5484D] px-4 font-sans text-[13px] font-semibold text-white hover:bg-[#D43B40]"
            >
              Cancel all calls
            </button>
          </div>
        </div>
      </Modal>

      <Toast
        isOpen={Boolean(toast?.message)}
        variant="success"
        message={toast?.message || ''}
        actionLabel={toast?.actionLabel}
        onAction={toast?.onAction}
      />
    </div>
  );
}
