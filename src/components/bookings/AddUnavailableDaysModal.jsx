import { useMemo, useState } from 'react';
import calendarIcon from '../../assets/calendar.png';
import crossIcon from '../../assets/cross.png';
import dropTriangleIcon from '../../assets/drop-triangle.png';
import warnBrownIcon from '../../assets/warn-brown.png';
import { Modal } from '../ui';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const SHORT_MONTHS = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
];

const BOOKED_CALLS = [
  {
    id: 'call-1',
    year: 2026,
    month: 9, // October (0-indexed)
    day: 21,
    name: 'Ananya Rao',
    detail: 'Wed, Oct 21 · 6:00 PM · Voice',
  },
  {
    id: 'call-2',
    year: 2026,
    month: 9,
    day: 22,
    name: 'Mamaearth',
    detail: 'Thu, Oct 22 · 2:00 PM · Video',
  },
];

// Reference "today" matching the October 2026 Figma state (days 1-11 are past).
const REFERENCE_TODAY = new Date(2026, 9, 12);

function toTimestamp(year, month, day) {
  return new Date(year, month, day).getTime();
}

function formatDayShort(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function CaretIcon({ direction = 'left' }) {
  return (
    <img
      src={dropTriangleIcon}
      alt=""
      aria-hidden="true"
      className={`h-[12px] w-[12px] object-contain ${
        direction === 'left' ? 'rotate-90' : '-rotate-90'
      }`}
    />
  );
}

/**
 * C27 — Add unavailable days modal with interactive date-range calendar and booked-call warnings.
 */
export function AddUnavailableDaysModal({
  isOpen,
  onClose,
  existingUnavailable = [],
  onAdd,
}) {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(9); // October 2026
  const [rangeStart, setRangeStart] = useState(() => new Date(2026, 9, 20));
  const [rangeEnd, setRangeEnd] = useState(() => new Date(2026, 9, 22));
  const [note, setNote] = useState('');

  const blockedInViewMonth = useMemo(() => {
    const blocked = new Map();
    const viewShort = SHORT_MONTHS[viewMonth];
    for (const item of existingUnavailable) {
      if (item.month !== viewShort) continue;
      if (item.year && item.year !== viewYear) continue;
      const parts = String(item.dates || '')
        .split(/[–-]/)
        .map((n) => Number(n.trim()))
        .filter((n) => !Number.isNaN(n) && n > 0);
      if (parts.length === 0) continue;
      const start = parts[0];
      const end = parts[parts.length - 1];
      for (let d = start; d <= end; d += 1) {
        blocked.set(d, item);
      }
    }
    return blocked;
  }, [existingUnavailable, viewMonth, viewYear]);

  const monthBlocksNote = useMemo(() => {
    const viewShort = SHORT_MONTHS[viewMonth];
    const matching = existingUnavailable.filter(
      (item) => item.month === viewShort && (!item.year || item.year === viewYear),
    );
    if (matching.length === 0) return null;
    const capMonth = `${viewShort[0]}${viewShort.slice(1).toLowerCase()}`;
    return matching
      .map((item) => `${capMonth} ${item.dates} is already unavailable (${item.title})`)
      .join(' · ');
  }, [existingUnavailable, viewMonth, viewYear]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Convert Sunday=0..Saturday=6 into Monday-first index (Mo=0..Su=6)
    const leadingBlanks = (firstDay.getDay() + 6) % 7;
    const cells = [];

    for (let i = 0; i < leadingBlanks; i += 1) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push(d);
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, [viewYear, viewMonth]);

  const startTs = rangeStart ? rangeStart.getTime() : null;
  const endTs = rangeEnd ? rangeEnd.getTime() : null;

  const dayCount = useMemo(() => {
    if (startTs === null || endTs === null) return 0;
    return Math.round((endTs - startTs) / 86400000) + 1;
  }, [startTs, endTs]);

  const affectedCalls = useMemo(() => {
    if (startTs === null || endTs === null) return [];
    return BOOKED_CALLS.filter((call) => {
      const ts = toTimestamp(call.year, call.month, call.day);
      return ts >= startTs && ts <= endTs;
    });
  }, [startTs, endTs]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (day) => {
    const clicked = new Date(viewYear, viewMonth, day);
    const clickedTs = clicked.getTime();
    if (clickedTs < REFERENCE_TODAY.getTime() || blockedInViewMonth.has(day)) {
      return;
    }

    if (startTs === null || endTs === null || startTs !== endTs) {
      setRangeStart(clicked);
      setRangeEnd(clicked);
      return;
    }

    if (clickedTs < startTs) {
      setRangeStart(clicked);
      setRangeEnd(new Date(startTs));
    } else {
      setRangeEnd(clicked);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!rangeStart || !rangeEnd) return;

    const startMonthShort = SHORT_MONTHS[rangeStart.getMonth()];
    const endMonthShort = SHORT_MONTHS[rangeEnd.getMonth()];
    const startDayNum = rangeStart.getDate();
    const endDayNum = rangeEnd.getDate();

    const datesLabel =
      startMonthShort === endMonthShort
        ? startDayNum === endDayNum
          ? `${startDayNum}`
          : `${startDayNum}–${endDayNum}`
        : `${startDayNum}–${endMonthShort} ${endDayNum}`;

    onAdd?.({
      id: `unavail-${Date.now()}`,
      month: startMonthShort,
      year: rangeStart.getFullYear(),
      dates: datesLabel,
      title: note.trim() || 'Unavailable',
      subtitle: 'Unavailable all day',
    });
    setNote('');
    onClose?.();
  };

  const summaryText =
    rangeStart && rangeEnd
      ? startTs === endTs
        ? `${formatDayShort(rangeStart)} · 1 day unavailable`
        : `${formatDayShort(rangeStart)} – ${formatDayShort(rangeEnd)} · ${dayCount} days unavailable`
      : 'Select dates above';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      padding="none"
      radius="md"
      backdrop="scrimDark"
      ariaLabel="Add unavailable days"
      className="!rounded-[18px] !border-0 p-[28px] shadow-[0px_8px_24px_rgba(0,0,0,0.2)] max-h-[92vh] overflow-y-auto"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-sans text-[20px] leading-[26px] font-semibold text-[#18171D]">
              Add unavailable days
            </h2>
            <p className="mt-1 font-sans text-[13px] leading-[17px] text-[#5F5F69]">
              Pick the days you&apos;re not available. No one can book you on these days.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-[#F5F6F9]"
          >
            <img
              src={crossIcon}
              alt=""
              aria-hidden="true"
              className="h-[11px] w-[11px] object-contain"
            />
          </button>
        </div>

        {/* Calendar */}
        <div className="rounded-[12px] border border-[#E6E3DE] p-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#5F5F69] hover:bg-[#F5F6F9] hover:text-[#18171D]"
            >
              <CaretIcon direction="left" />
            </button>
            <span className="font-sans text-[14px] leading-[18px] font-semibold text-[#18171D]">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#5F5F69] hover:bg-[#F5F6F9] hover:text-[#18171D]"
            >
              <CaretIcon direction="right" />
            </button>
          </div>

          <div className="mt-2.5 grid grid-cols-7">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="flex h-[24px] items-center justify-center font-sans text-[11px] leading-[14px] font-medium text-[#8A8A96]"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-y-0.5">
            {calendarCells.map((day, idx) => {
              if (!day) {
                return <div key={`empty-${idx}`} className="h-[36px]" />;
              }

              const ts = toTimestamp(viewYear, viewMonth, day);
              const isPast = ts < REFERENCE_TODAY.getTime();
              const isAlreadyOff = blockedInViewMonth.has(day);
              const isDisabled = isPast || isAlreadyOff;

              const isStart = startTs !== null && ts === startTs;
              const isEnd = endTs !== null && ts === endTs;
              const isInRange =
                startTs !== null &&
                endTs !== null &&
                ts > startTs &&
                ts < endTs;
              const isSingleSelected = isStart && isEnd;

              let cellStyle =
                'text-[#18171D] font-normal hover:bg-[#F5F6F9] rounded-[8px]';
              if (isPast) {
                cellStyle = 'text-[#BEBDC4] font-normal cursor-not-allowed';
              } else if (isAlreadyOff) {
                cellStyle = 'text-[#8A8A96] font-normal cursor-not-allowed';
              } else if (isSingleSelected) {
                cellStyle =
                  'bg-[#18171D] text-white font-semibold rounded-[8px]';
              } else if (isStart) {
                cellStyle =
                  'bg-[#18171D] text-white font-semibold rounded-l-[8px]';
              } else if (isEnd) {
                cellStyle =
                  'bg-[#18171D] text-white font-semibold rounded-r-[8px]';
              } else if (isInRange) {
                cellStyle = 'bg-[#E2E0E6] text-[#18171D] font-semibold';
              }

              return (
                <button
                  key={`${viewYear}-${viewMonth}-${day}`}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleDayClick(day)}
                  className={`flex h-[36px] items-center justify-center font-sans text-[13px] leading-[17px] transition-colors ${cellStyle}`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {monthBlocksNote && (
            <p className="mt-2 font-sans text-[11px] leading-[14px] text-[#8A8A96]">
              {monthBlocksNote}
            </p>
          )}
        </div>

        {/* Summary pill */}
        <div className="flex items-center gap-2 rounded-[10px] bg-[#F3F2F0] px-3 py-2.5">
          <img
            src={calendarIcon}
            alt=""
            aria-hidden="true"
            className="h-[14px] w-[14px] shrink-0 object-contain"
          />
          <span className="font-sans text-[13px] leading-[17px] font-semibold text-[#18171D]">
            {summaryText}
          </span>
        </div>

        {/* Optional Note */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="unavailable-note"
            className="font-sans text-[12px] leading-[16px] font-semibold text-[#353241]"
          >
            Note for yourself (optional)
          </label>
          <input
            id="unavailable-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Goa shoot"
            className="h-[40px] w-full rounded-[10px] border border-[#E6E3DE] bg-white px-3 font-sans text-[14px] leading-[18px] text-[#18171D] placeholder:text-[#A09FA8] focus:border-[#18171D] focus:outline-none"
          />
        </div>

        {/* Affected calls warning */}
        {affectedCalls.length > 0 && (
          <div className="flex flex-col gap-2.5 rounded-[12px] bg-[#FFF4E5] px-4 py-3.5">
            <div className="flex items-center gap-2">
              <img
                src={warnBrownIcon}
                alt=""
                aria-hidden="true"
                className="h-[14px] w-[14px] shrink-0 object-contain"
              />
              <span className="font-sans text-[13px] leading-[17px] font-semibold text-[#B06810]">
                {affectedCalls.length === 1
                  ? '1 booked call falls on these days'
                  : `${affectedCalls.length} booked calls fall on these days`}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {affectedCalls.map((call) => (
                <div key={call.id} className="flex items-center gap-2">
                  <span className="font-sans text-[13px] leading-[17px] font-semibold text-[#18171D]">
                    {call.name}
                  </span>
                  <span className="font-sans text-[12px] leading-[16px] text-[#5F5F69]">
                    {call.detail}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-sans text-[13px] leading-[19px] text-[#B06810]">
              These calls stay booked. If you can&apos;t make one, cancel it from Upcoming — they&apos;ll get your booking link to pick another time.
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-[42px] items-center justify-center rounded-[10px] border border-[#E6E3DE] bg-white px-[18px] font-sans text-[14px] leading-[18px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!rangeStart || !rangeEnd}
            className="inline-flex h-[42px] items-center justify-center rounded-[10px] bg-[#18171D] px-[18px] font-sans text-[14px] leading-[18px] font-semibold text-white transition-colors hover:bg-[#2E2D36] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add unavailable days
          </button>
        </div>
      </form>
    </Modal>
  );
}
