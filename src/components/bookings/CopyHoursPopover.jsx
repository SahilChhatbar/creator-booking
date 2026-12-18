import { useEffect, useMemo, useRef, useState } from 'react';
import { Checkbox } from '../ui';

const WEEKDAY_IDS = new Set(['mon', 'tue', 'wed', 'thu', 'fri']);

function normalizeSlotsSignature(slots = []) {
  return [...slots]
    .map((slot) => `${slot.start}|${slot.end}`)
    .sort()
    .join(',');
}

function hasMatchingHours(sourceRow, targetRow) {
  if (!targetRow.enabled) return false;
  return (
    normalizeSlotsSignature(sourceRow.slots) ===
    normalizeSlotsSignature(targetRow.slots)
  );
}

function formatDayList(days) {
  const shortNames = days.map((row) => row.day.slice(0, 3));
  if (shortNames.length === 0) return '';
  if (shortNames.length === 1) return shortNames[0];
  if (shortNames.length === 2) return `${shortNames[0]} and ${shortNames[1]}`;
  return `${shortNames.slice(0, -1).join(', ')} and ${
    shortNames[shortNames.length - 1]
  }`;
}

function getInitialTargets(sourceRow, weeklyHours) {
  const candidates = weeklyHours.filter(
    (row) => row.id !== sourceRow.id && !hasMatchingHours(sourceRow, row),
  );
  const weekdayTargets = candidates
    .filter((row) => row.enabled && WEEKDAY_IDS.has(row.id))
    .map((row) => row.id);

  if (weekdayTargets.length > 0) {
    return weekdayTargets;
  }
  return candidates.filter((row) => row.enabled).map((row) => row.id);
}

/**
 * Popover allowing creators to copy one day's time blocks to selected days,
 * highlighting days that already match (C26 / C26b).
 */
export function CopyHoursPopover({
  sourceRow,
  weeklyHours,
  summaryText,
  onCancel,
  onApply,
}) {
  const [selectedIds, setSelectedIds] = useState(() =>
    getInitialTargets(sourceRow, weeklyHours),
  );
  const popoverRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        onCancel();
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [onCancel]);

  const targetDays = useMemo(
    () => weeklyHours.filter((row) => row.id !== sourceRow.id),
    [sourceRow.id, weeklyHours],
  );

  const matchingDays = useMemo(
    () => targetDays.filter((row) => hasMatchingHours(sourceRow, row)),
    [sourceRow, targetDays],
  );

  const toggleDay = (dayId) => {
    setSelectedIds((prev) =>
      prev.includes(dayId)
        ? prev.filter((id) => id !== dayId)
        : [...prev, dayId],
    );
  };

  const count = selectedIds.length;
  const singleSelectedDay =
    count === 1 ? targetDays.find((d) => d.id === selectedIds[0]) : null;
  const applyLabel = singleSelectedDay
    ? `Copy to ${singleSelectedDay.day}`
    : `Copy to ${count} days`;

  return (
    <div
      ref={popoverRef}
      role="dialog"
      aria-label={`Copy ${sourceRow.day}'s hours`}
      className="absolute top-[calc(100%+8px)] right-0 z-40 flex w-[280px] flex-col gap-[10px] rounded-[12px] border border-[#E6E3DE] bg-white p-4 shadow-[0px_8px_24px_rgba(0,0,0,0.16)]"
    >
      <div>
        <h3 className="font-sans text-[14px] leading-[18px] font-semibold text-[#18171D]">
          Copy {sourceRow.day}&rsquo;s hours to
        </h3>
        <p className="mt-1 font-sans text-[12px] leading-[16px] text-[#5F5F69]">
          {summaryText}
        </p>
      </div>

      {matchingDays.length > 0 && (
        <div className="rounded-[8px] bg-[#F3F2F0] px-[10px] py-[8px] font-sans text-[12px] leading-[16px] text-[#353241]">
          {formatDayList(matchingDays)}{' '}
          {matchingDays.length === 1 ? 'already has' : 'already have'} these
          hours — nothing to copy there.
        </div>
      )}

      <div className="flex flex-col gap-0.5">
        {targetDays.map((row) => {
          const isSameHours = hasMatchingHours(sourceRow, row);
          const isChecked = isSameHours || selectedIds.includes(row.id);

          return (
            <div
              key={row.id}
              onClick={isSameHours ? undefined : () => toggleDay(row.id)}
              className={`flex items-center gap-[10px] py-[4px] ${
                isSameHours ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  size="sm"
                  checked={isChecked}
                  disabled={isSameHours}
                  onChange={() => toggleDay(row.id)}
                  ariaLabel={`Copy hours to ${row.day}`}
                />
              </span>
              <span
                className={`flex-1 font-sans text-[13px] leading-[17px] font-medium ${
                  isSameHours ? 'text-[#8A8A96]' : 'text-[#353241]'
                }`}
              >
                {row.day}
              </span>
              {isSameHours ? (
                <span className="font-sans text-[11px] leading-[14px] font-medium text-[#8A8A96]">
                  Same hours
                </span>
              ) : !row.enabled ? (
                <span className="font-sans text-[11px] leading-[14px] font-medium text-[#8A8A96]">
                  Turns it on
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <p className="font-sans text-[11px] leading-[14px] text-[#8A8A96]">
        Replaces the hours on the days you pick.
      </p>

      <div className="flex items-center justify-end gap-2 pt-0.5">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex h-[35px] items-center justify-center rounded-[10px] border border-[#E6E3DE] bg-white px-[14px] font-sans text-[13px] leading-[17px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={count === 0}
          onClick={() => onApply(selectedIds)}
          className="inline-flex h-[35px] items-center justify-center rounded-[10px] bg-[#18171D] px-[14px] font-sans text-[13px] leading-[17px] font-semibold text-white transition-colors hover:bg-[#2E2D36] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {applyLabel}
        </button>
      </div>
    </div>
  );
}
