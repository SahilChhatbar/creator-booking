import { useEffect, useRef, useState } from 'react';
import crossIcon from '../../assets/cross.png';
import dropTriangleIcon from '../../assets/drop-triangle.png';
import { HALF_HOUR_TIMES, parseTimeToMinutes } from './timeSlotUtils';

function CaretDownIcon() {
  return (
    <img
      src={dropTriangleIcon}
      alt=""
      aria-hidden="true"
      className="h-[11px] w-[11px] shrink-0 object-contain"
    />
  );
}

function CheckIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 7.25L5.5 10.25L11.5 3.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Inline time-block editor matching C25 ("New block (editing)" + "Time list" popover).
 */
export function TimeBlockEditor({
  start,
  end,
  otherSlots = [],
  initialOpenField = 'start',
  dayLabel,
  onChangeStart,
  onChangeEnd,
  onConfirm,
  onCancel,
}) {
  const [openField, setOpenField] = useState(initialOpenField);
  const containerRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpenField(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!openField || !listRef.current) return;
    const selectedEl = listRef.current.querySelector('[data-selected="true"]');
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'center' });
    }
  }, [openField]);

  const startMinutes = parseTimeToMinutes(start);
  const endMinutes = parseTimeToMinutes(end);
  const otherRanges = otherSlots.map((slot) => ({
    start: parseTimeToMinutes(slot.start),
    end: parseTimeToMinutes(slot.end),
  }));

  const isStartInUse = (mins) =>
    otherRanges.some((range) => mins >= range.start && mins <= range.end);

  const isEndInUse = (mins) =>
    otherRanges.some(
      (range) =>
        (mins > range.start && mins <= range.end) ||
        (startMinutes < range.start && mins > range.start),
    );

  const handleSelectTime = (field, label, mins) => {
    if (field === 'start') {
      onChangeStart(label);
      if (endMinutes <= mins) {
        const nextEnd =
          HALF_HOUR_TIMES.find((t) => t.minutes >= mins + 60) ||
          HALF_HOUR_TIMES[HALF_HOUR_TIMES.length - 1];
        onChangeEnd(nextEnd.label);
      }
      setOpenField('end');
    } else {
      onChangeEnd(label);
      setOpenField(null);
    }
  };

  const renderDropdown = (field) => {
    const activeLabel = field === 'start' ? start : end;
    const options =
      field === 'start'
        ? HALF_HOUR_TIMES.slice(0, -1)
        : HALF_HOUR_TIMES.filter((t) => t.minutes > startMinutes);

    return (
      <div
        role="listbox"
        aria-label={`${dayLabel} ${field} time options`}
        className="absolute top-[calc(100%+6px)] left-0 z-40 w-[190px] rounded-[10px] border border-[#E6E3DE] bg-white px-[6px] pt-[6px] pb-[10px] shadow-[0px_8px_24px_rgba(0,0,0,0.14)]"
      >
        <div
          ref={listRef}
          className="preview-scrollbar flex max-h-[192px] flex-col gap-[2px] overflow-y-auto pr-0.5"
        >
          {options.map((option) => {
            const inUse =
              field === 'start'
                ? isStartInUse(option.minutes)
                : isEndInUse(option.minutes);
            const selected = option.label === activeLabel;

            return (
              <button
                key={option.label}
                type="button"
                role="option"
                aria-selected={selected}
                data-selected={selected}
                disabled={inUse}
                onClick={() => handleSelectTime(field, option.label, option.minutes)}
                className={`flex h-[31px] w-full shrink-0 items-center justify-between rounded-[6px] px-[10px] text-left font-sans text-[13px] leading-[17px] transition-colors ${
                  inUse
                    ? 'cursor-not-allowed text-[#BEBDC4]'
                    : selected
                      ? 'bg-[#F3F2F0] font-semibold text-[#18171D]'
                      : 'font-normal text-[#18171D] hover:bg-[#F7F6F4]'
                }`}
              >
                <span>{option.label}</span>
                {inUse ? (
                  <span className="text-[10px] leading-[13px] font-medium text-[#BEBDC4]">
                    In use
                  </span>
                ) : selected ? (
                  <span className="text-[#18171D]">
                    <CheckIcon size={12} />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="my-[6px] h-px w-full bg-[#E6E3DE]" />
        <p className="px-[4px] font-sans text-[11px] leading-[14px] text-[#8A8A96]">
          Times already in your hours are greyed out.
        </p>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center gap-[6px] rounded-[10px] bg-[#F3F2F0] px-[6px] py-[4px]"
    >
      {/* Start time trigger */}
      <div className="relative">
        <button
          type="button"
          aria-label={`${dayLabel} start time`}
          aria-expanded={openField === 'start'}
          onClick={() =>
            setOpenField((current) => (current === 'start' ? null : 'start'))
          }
          className={`flex h-[34px] min-w-[92px] items-center justify-between gap-[6px] rounded-[8px] bg-white px-[10px] font-sans text-[13px] leading-[17px] font-medium text-[#18171D] transition-colors ${
            openField === 'start'
              ? 'border-[1.5px] border-[#18171D]'
              : 'border border-[#E6E3DE] hover:border-[#C7C3BC]'
          }`}
        >
          <span>{start}</span>
          <CaretDownIcon />
        </button>
        {openField === 'start' && renderDropdown('start')}
      </div>

      <span className="font-sans text-[13px] text-[#5F5F69]">–</span>

      {/* End time trigger */}
      <div className="relative">
        <button
          type="button"
          aria-label={`${dayLabel} end time`}
          aria-expanded={openField === 'end'}
          onClick={() =>
            setOpenField((current) => (current === 'end' ? null : 'end'))
          }
          className={`flex h-[34px] min-w-[92px] items-center justify-between gap-[6px] rounded-[8px] bg-white px-[10px] font-sans text-[13px] leading-[17px] font-medium text-[#18171D] transition-colors ${
            openField === 'end'
              ? 'border-[1.5px] border-[#18171D]'
              : 'border border-[#E6E3DE] hover:border-[#C7C3BC]'
          }`}
        >
          <span>{end}</span>
          <CaretDownIcon />
        </button>
        {openField === 'end' && renderDropdown('end')}
      </div>

      {/* Confirm (ok) */}
      <button
        type="button"
        onClick={onConfirm}
        aria-label="Confirm time block"
        className="inline-flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[8px] bg-[#18171D] text-white transition-colors hover:bg-[#2E2D36]"
      >
        <CheckIcon size={14} />
      </button>

      {/* Cancel / Remove (no) */}
      <button
        type="button"
        onClick={onCancel}
        aria-label="Cancel or remove time block"
        className="inline-flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[8px] border border-[#E6E3DE] bg-transparent transition-colors hover:bg-white"
      >
        <img
          src={crossIcon}
          alt=""
          aria-hidden="true"
          className="h-[10px] w-[10px] object-contain"
        />
      </button>
    </div>
  );
}
