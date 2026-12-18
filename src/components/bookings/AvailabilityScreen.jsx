import { useState } from 'react';
import arrowOpenIcon from '../../assets/arrow-open.png';
import backArrowIcon from '../../assets/back-arrow.png';
import calendarIcon from '../../assets/calendar.png';
import crossIcon from '../../assets/cross.png';
import globeIcon from '../../assets/globe.png';
import phoneIcon from '../../assets/phone.png';
import shieldIcon from '../../assets/shield.png';
import { Checkbox, CompactSelect, Toast } from '../ui';
import { AddUnavailableDaysModal } from './AddUnavailableDaysModal';
import { CopyHoursPopover } from './CopyHoursPopover';
import { TimeBlockEditor } from './TimeBlockEditor';
import { UnsavedChangesModal } from './UnsavedChangesModal';
import { suggestNextSlot } from './timeSlotUtils';

const TIMEZONES = [
  'Asia/Kolkata (IST)',
  'America/New_York (EST)',
  'America/Los_Angeles (PST)',
  'Europe/London (GMT)',
  'Asia/Singapore (SGT)',
];

const BREAK_OPTIONS = ['None', '5 min', '10 min', '15 min', '30 min'];
const NOTICE_OPTIONS = ['2 hours', '6 hours', '12 hours', '24 hours', '48 hours'];
const WINDOW_OPTIONS = ['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead', '90 days ahead'];

const RECOMMENDED_RULES = {
  breakMinutes: '15 min',
  minNotice: '24 hours',
  bookingWindow: '30 days ahead',
};

const INITIAL_WEEKLY_HOURS = [
  {
    id: 'mon',
    day: 'Monday',
    enabled: true,
    slots: [
      { id: 'mon-1', start: '10:00 AM', end: '1:00 PM' },
      { id: 'mon-2', start: '3:00 PM', end: '6:00 PM' },
    ],
  },
  {
    id: 'tue',
    day: 'Tuesday',
    enabled: true,
    slots: [
      { id: 'tue-1', start: '10:00 AM', end: '1:00 PM' },
      { id: 'tue-2', start: '2:00 PM', end: '6:00 PM' },
    ],
  },
  {
    id: 'wed',
    day: 'Wednesday',
    enabled: true,
    slots: [{ id: 'wed-1', start: '10:00 AM', end: '6:00 PM' }],
  },
  {
    id: 'thu',
    day: 'Thursday',
    enabled: true,
    slots: [
      { id: 'thu-1', start: '11:00 AM', end: '1:00 PM' },
      { id: 'thu-2', start: '2:00 PM', end: '6:00 PM' },
    ],
  },
  {
    id: 'fri',
    day: 'Friday',
    enabled: true,
    slots: [{ id: 'fri-1', start: '10:00 AM', end: '4:00 PM' }],
  },
  {
    id: 'sat',
    day: 'Saturday',
    enabled: true,
    slots: [{ id: 'sat-1', start: '11:00 AM', end: '2:00 PM' }],
  },
  {
    id: 'sun',
    day: 'Sunday',
    enabled: false,
    slots: [{ id: 'sun-1', start: '10:00 AM', end: '2:00 PM' }],
  },
];

const INITIAL_UNAVAILABLE = [
  {
    id: 'unavail-1',
    month: 'OCT',
    year: 2026,
    dates: '15–18',
    title: 'Travelling',
    subtitle: 'Unavailable all day',
  },
];

function formatSlotLabel(start, end) {
  const startMeridiem = start.slice(-2);
  const endMeridiem = end.slice(-2);
  if (startMeridiem === endMeridiem) {
    return `${start.replace(/\s?(AM|PM)$/, '')} – ${end}`;
  }
  return `${start} – ${end}`;
}

function CurrencyCircleDollarIcon({ className = 'w-[15px] h-[15px]' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 4.4v7.2M9.8 6.1c0-.72-.78-1.2-1.8-1.2s-1.8.48-1.8 1.2c0 .75.78 1.05 1.8 1.3s1.8.55 1.8 1.35-.78 1.25-1.8 1.25-1.8-.48-1.8-1.25"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * C5 — Bookings Availability & booking rules screen.
 */
export function AvailabilityScreen({
  creator = {},
  onBack,
  onSaved,
  onOpenBookingPage,
  onDirtyChange,
  externalLeaveRequested = false,
  onCancelExternalLeave,
  onConfirmExternalLeave,
}) {
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [weeklyHours, setWeeklyHours] = useState(INITIAL_WEEKLY_HOURS);
  const [editingSlot, setEditingSlot] = useState(null); // { dayId, slotId, start, end }
  const [draftBlock, setDraftBlock] = useState(null); // { dayId, start, end }
  const [copySourceId, setCopySourceId] = useState(null);
  const [copiedDayId, setCopiedDayId] = useState(null);

  const [unavailableDays, setUnavailableDays] = useState(INITIAL_UNAVAILABLE);
  const [showAddUnavailableModal, setShowAddUnavailableModal] = useState(false);

  const [bookingRules, setBookingRules] = useState(RECOMMENDED_RULES);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState('availability'); // 'availability' | 'pricing'
  const [callPricing, setCallPricing] = useState({
    videoEnabled: true,
    videoDuration: '30 min',
    videoPrice: '1500',
    voiceEnabled: true,
    voiceDuration: '15 min',
    voicePrice: '800',
  });
  const [pendingExitAction, setPendingExitAction] = useState(null); // null | 'back' | 'bookingPage' | 'tab:pricing' | 'tab:availability'

  const handleSlug = creator.username || 'aanya';

  const markDirty = () => {
    setHasUnsavedChanges(true);
    onDirtyChange?.(true);
    setShowSavedToast(false);
  };

  const handleToggleDay = (dayId) => {
    markDirty();
    setWeeklyHours((prev) =>
      prev.map((row) =>
        row.id === dayId
          ? {
              ...row,
              enabled: !row.enabled,
              slots:
                row.slots.length > 0
                  ? row.slots
                  : [{ id: `${dayId}-${Date.now()}`, start: '10:00 AM', end: '4:00 PM' }],
            }
          : row,
      ),
    );
  };

  const handleStartAddBlock = (row) => {
    const suggested = suggestNextSlot(row.slots);
    setEditingSlot(null);
    setDraftBlock({
      dayId: row.id,
      start: suggested.start,
      end: suggested.end,
    });
    onDirtyChange?.(true);
    setShowSavedToast(false);
  };

  const handleConfirmDraftBlock = () => {
    if (!draftBlock) return;
    markDirty();
    const { dayId, start, end } = draftBlock;
    const newSlot = {
      id: `${dayId}-${Date.now()}`,
      start,
      end,
    };
    setWeeklyHours((prev) =>
      prev.map((row) =>
        row.id === dayId
          ? { ...row, enabled: true, slots: [...row.slots, newSlot] }
          : row,
      ),
    );
    setDraftBlock(null);
  };

  const handleConfirmEditSlot = () => {
    if (!editingSlot) return;
    markDirty();
    const { dayId, slotId, start, end } = editingSlot;
    setWeeklyHours((prev) =>
      prev.map((row) =>
        row.id === dayId
          ? {
              ...row,
              slots: row.slots.map((slot) =>
                slot.id === slotId ? { ...slot, start, end } : slot,
              ),
            }
          : row,
      ),
    );
    setEditingSlot(null);
  };

  const handleRemoveSlot = (dayId, slotId) => {
    markDirty();
    setWeeklyHours((prev) =>
      prev.map((row) => {
        if (row.id !== dayId) return row;
        const remaining = row.slots.filter((slot) => slot.id !== slotId);
        return {
          ...row,
          enabled: remaining.length > 0 ? row.enabled : false,
          slots: remaining,
        };
      }),
    );
    setEditingSlot(null);
  };

  const handleApplyCopyHours = (sourceRow, targetIds) => {
    if (!sourceRow.enabled || sourceRow.slots.length === 0 || targetIds.length === 0) {
      setCopySourceId(null);
      return;
    }
    const targetSet = new Set(targetIds);
    markDirty();
    setWeeklyHours((prev) =>
      prev.map((row) => {
        if (!targetSet.has(row.id)) return row;
        return {
          ...row,
          enabled: true,
          slots: sourceRow.slots.map((slot, index) => ({
            ...slot,
            id: `${row.id}-copy-${Date.now()}-${index}`,
          })),
        };
      }),
    );
    setCopySourceId(null);
    setCopiedDayId(sourceRow.id);
    window.setTimeout(() => {
      setCopiedDayId((current) => (current === sourceRow.id ? null : current));
    }, 1500);
  };

  const handleAddUnavailableEntry = (entry) => {
    markDirty();
    setUnavailableDays((prev) => [...prev, entry]);
  };

  const handleRemoveUnavailable = (id) => {
    markDirty();
    setUnavailableDays((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRuleChange = (field, value) => {
    markDirty();
    setBookingRules((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetRules = () => {
    markDirty();
    setBookingRules(RECOMMENDED_RULES);
  };

  const saveAvailabilityAndThen = (afterSave) => {
    if (isSaving) return;
    if (draftBlock) {
      handleConfirmDraftBlock();
    }
    if (editingSlot) {
      handleConfirmEditSlot();
    }
    setCopySourceId(null);
    setHasUnsavedChanges(false);
    onDirtyChange?.(false);
    setIsSaving(true);
    setShowSavedToast(false);
    window.setTimeout(() => {
      setIsSaving(false);
      onSaved?.();
      if (afterSave) {
        afterSave();
      } else {
        setShowSavedToast(true);
        window.setTimeout(() => setShowSavedToast(false), 3000);
      }
    }, 800);
  };

  const handleSaveAvailability = () => {
    saveAvailabilityAndThen();
  };

  const canSave =
    hasUnsavedChanges ||
    Boolean(draftBlock) ||
    Boolean(editingSlot) ||
    Boolean(copySourceId);

  const runLeaveTarget = (target, didSave = false) => {
    if (target === 'tab:pricing') {
      setActiveTab('pricing');
    } else if (target === 'tab:availability') {
      setActiveTab('availability');
    } else if (target === 'back') {
      onBack?.(didSave);
    } else if (target === 'bookingPage') {
      onOpenBookingPage?.();
    } else if (externalLeaveRequested) {
      onConfirmExternalLeave?.(didSave);
    }
  };

  const handleSelectTab = (nextTab) => {
    if (nextTab === activeTab) return;
    if (canSave) {
      setPendingExitAction(`tab:${nextTab}`);
      return;
    }
    setActiveTab(nextTab);
  };

  const handlePricingChange = (field, value) => {
    markDirty();
    setCallPricing((prev) => ({ ...prev, [field]: value }));
  };

  const handleAttemptBack = () => {
    if (canSave) {
      setPendingExitAction('back');
      return;
    }
    onDirtyChange?.(false);
    onBack?.(false);
  };

  const handleAttemptOpenBookingPage = () => {
    if (canSave) {
      setPendingExitAction('bookingPage');
      return;
    }
    onDirtyChange?.(false);
    onOpenBookingPage?.();
  };

  const handleKeepEditing = () => {
    setPendingExitAction(null);
    onCancelExternalLeave?.();
  };

  const handleDiscardAndLeave = () => {
    const target = pendingExitAction;
    setDraftBlock(null);
    setEditingSlot(null);
    setCopySourceId(null);
    setHasUnsavedChanges(false);
    onDirtyChange?.(false);
    setPendingExitAction(null);
    runLeaveTarget(target, false);
  };

  const handleSaveAndLeave = () => {
    const target = pendingExitAction;
    saveAvailabilityAndThen(() => {
      setPendingExitAction(null);
      runLeaveTarget(target, true);
    });
  };

  const handleCopyBookingLink = async () => {
    const url = `https://creator.link/${handleSlug}`;
    try {
      await navigator.clipboard?.writeText(url);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; visual state still confirms.
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="min-h-full bg-white pb-24">
      <div className="mx-auto max-w-[1100px] px-7 py-6">
        {/* Back link */}
        <button
          type="button"
          onClick={handleAttemptBack}
          className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#5F5F69] transition-colors hover:text-[#18171D]"
        >
          <img
            src={backArrowIcon}
            alt=""
            aria-hidden="true"
            className="h-[14px] w-[14px] object-contain"
          />
          <span>Bookings</span>
        </button>

        {/* Page Header */}
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-sans text-[24px] leading-[31px] font-semibold tracking-[-0.02em] text-[#18171D]">
              Availability &amp; pricing
            </h1>
            <p className="mt-0.5 font-sans text-[13px] leading-[18px] text-[#5F5F69]">
              Set when people can book you, and what your calls cost.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <CompactSelect
              ariaLabel="Timezone"
              value={timezone}
              onChange={(val) => {
                setTimezone(val);
                markDirty();
              }}
              options={TIMEZONES}
              leftIcon={
                <img
                  src={globeIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-[14px] w-[14px] object-contain"
                />
              }
              className="min-w-[180px]"
            />

            <button
              type="button"
              onClick={handleSaveAvailability}
              disabled={!canSave || isSaving}
              className={`h-[40px] rounded-[10px] px-[18px] font-sans text-[14px] leading-[18px] font-semibold transition-colors ${
                isSaving
                  ? 'cursor-wait bg-[#353241] text-white'
                  : canSave
                    ? 'bg-[#18171D] text-white hover:bg-[#2E2D36]'
                    : 'cursor-default bg-[#ECEAE7] text-[#A09FA8]'
              }`}
            >
              {isSaving
                ? 'Saving…'
                : activeTab === 'pricing'
                  ? 'Save pricing'
                  : 'Save availability'}
            </button>
          </div>
        </div>

        {/* Availability / Pricing Tabs */}
        <div
          role="tablist"
          aria-label="Availability and pricing sections"
          className="mt-6 inline-flex h-[46px] items-center gap-1 rounded-[12px] border border-[#E2E0E6] bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'availability'}
            onClick={() => handleSelectTab('availability')}
            className={`inline-flex h-[36px] items-center gap-2 rounded-[9px] px-[18px] font-sans text-[14px] leading-[18px] transition-colors ${
              activeTab === 'availability'
                ? 'bg-[#18171D] font-semibold text-white'
                : 'font-medium text-[#5F5F69] hover:text-[#18171D]'
            }`}
          >
            <img
              src={calendarIcon}
              alt=""
              aria-hidden="true"
              className={`h-[15px] w-[15px] object-contain ${
                activeTab === 'availability' ? 'brightness-0 invert' : 'opacity-70'
              }`}
            />
            <span>Availability</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pricing'}
            onClick={() => handleSelectTab('pricing')}
            className={`inline-flex h-[36px] items-center gap-2 rounded-[9px] px-[18px] font-sans text-[14px] leading-[18px] transition-colors ${
              activeTab === 'pricing'
                ? 'bg-[#18171D] font-semibold text-white'
                : 'font-medium text-[#5F5F69] hover:text-[#18171D]'
            }`}
          >
            <CurrencyCircleDollarIcon className="h-[15px] w-[15px]" />
            <span>Pricing</span>
          </button>
        </div>

        {activeTab === 'pricing' ? (
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Video Call Pricing */}
            <section className="rounded-[14px] border border-[#E2E0E6] bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-sans text-[16px] leading-[22px] font-semibold text-[#18171D]">
                    1:1 Video call
                  </h2>
                  <p className="mt-1 font-sans text-[13px] leading-[18px] text-[#5F5F69]">
                    Live face-to-face video session with camera and screen sharing.
                  </p>
                </div>
                <Checkbox
                  checked={callPricing.videoEnabled}
                  onChange={(checked) => handlePricingChange('videoEnabled', checked)}
                  ariaLabel="Enable 1:1 Video calls"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[12px] font-medium text-[#5F5F69]">
                    Duration
                  </label>
                  <div className="mt-1.5">
                    <CompactSelect
                      ariaLabel="Video call duration"
                      value={callPricing.videoDuration}
                      onChange={(val) => handlePricingChange('videoDuration', val)}
                      options={['15 min', '30 min', '45 min', '60 min']}
                      className="w-full justify-between"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="video-call-price"
                    className="block font-sans text-[12px] font-medium text-[#5F5F69]"
                  >
                    Price (INR)
                  </label>
                  <div className="mt-1.5 flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[#E2E0E6] bg-white px-3 focus-within:border-[#18171D]">
                    <span className="font-sans text-[13px] font-medium text-[#5F5F69]">₹</span>
                    <input
                      id="video-call-price"
                      type="text"
                      inputMode="numeric"
                      value={callPricing.videoPrice}
                      onChange={(event) =>
                        handlePricingChange(
                          'videoPrice',
                          event.target.value.replace(/[^\d]/g, ''),
                        )
                      }
                      className="w-full bg-transparent font-sans text-[13px] font-medium text-[#18171D] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Voice Call Pricing */}
            <section className="rounded-[14px] border border-[#E2E0E6] bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <img
                      src={phoneIcon}
                      alt=""
                      aria-hidden="true"
                      className="h-[15px] w-[15px] object-contain"
                    />
                    <h2 className="font-sans text-[16px] leading-[22px] font-semibold text-[#18171D]">
                      1:1 Voice call
                    </h2>
                  </div>
                  <p className="mt-1 font-sans text-[13px] leading-[18px] text-[#5F5F69]">
                    Audio-only session for quick Q&amp;As and advice calls.
                  </p>
                </div>
                <Checkbox
                  checked={callPricing.voiceEnabled}
                  onChange={(checked) => handlePricingChange('voiceEnabled', checked)}
                  ariaLabel="Enable 1:1 Voice calls"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[12px] font-medium text-[#5F5F69]">
                    Duration
                  </label>
                  <div className="mt-1.5">
                    <CompactSelect
                      ariaLabel="Voice call duration"
                      value={callPricing.voiceDuration}
                      onChange={(val) => handlePricingChange('voiceDuration', val)}
                      options={['10 min', '15 min', '30 min', '45 min']}
                      className="w-full justify-between"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="voice-call-price"
                    className="block font-sans text-[12px] font-medium text-[#5F5F69]"
                  >
                    Price (INR)
                  </label>
                  <div className="mt-1.5 flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[#E2E0E6] bg-white px-3 focus-within:border-[#18171D]">
                    <span className="font-sans text-[13px] font-medium text-[#5F5F69]">₹</span>
                    <input
                      id="voice-call-price"
                      type="text"
                      inputMode="numeric"
                      value={callPricing.voicePrice}
                      onChange={(event) =>
                        handlePricingChange(
                          'voicePrice',
                          event.target.value.replace(/[^\d]/g, ''),
                        )
                      }
                      className="w-full bg-transparent font-sans text-[13px] font-medium text-[#18171D] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : (
        /* Two-column body */
        <div className="mt-6 flex flex-col items-start gap-5 xl:flex-row">
          {/* Left Column: Weekly hours */}
          <section className="w-full min-w-0 flex-1 rounded-[14px] border border-[#E2E0E6] bg-white p-6">
            <div>
              <h2 className="font-sans text-[16px] leading-[22px] font-semibold text-[#18171D]">
                Weekly hours
              </h2>
              <p className="mt-1 font-sans text-[13px] leading-[18px] text-[#5F5F69]">
                Set when you&apos;re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
              </p>
            </div>

            <div className="mt-5 divide-y divide-[#F0EFEA]">
              {weeklyHours.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-col gap-3 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-2">
                    <div className="flex w-[112px] shrink-0 items-center gap-3">
                      <Checkbox
                        checked={row.enabled}
                        onChange={() => handleToggleDay(row.id)}
                        ariaLabel={`Toggle ${row.day}`}
                      />
                      <span
                        className={`font-sans text-[14px] font-medium ${
                          row.enabled ? 'text-[#18171D]' : 'text-[#A09FA8]'
                        }`}
                      >
                        {row.day}
                      </span>
                    </div>

                    {row.enabled ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {row.slots.map((slot) => {
                          const isEditing =
                            editingSlot?.dayId === row.id &&
                            editingSlot?.slotId === slot.id;

                          if (isEditing) {
                            return (
                              <TimeBlockEditor
                                key={slot.id}
                                dayLabel={row.day}
                                start={editingSlot.start}
                                end={editingSlot.end}
                                otherSlots={row.slots.filter((s) => s.id !== slot.id)}
                                initialOpenField="start"
                                onChangeStart={(val) =>
                                  setEditingSlot((prev) =>
                                    prev ? { ...prev, start: val } : prev,
                                  )
                                }
                                onChangeEnd={(val) =>
                                  setEditingSlot((prev) =>
                                    prev ? { ...prev, end: val } : prev,
                                  )
                                }
                                onConfirm={handleConfirmEditSlot}
                                onCancel={() => handleRemoveSlot(row.id, slot.id)}
                              />
                            );
                          }

                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => {
                                setDraftBlock(null);
                                setEditingSlot({
                                  dayId: row.id,
                                  slotId: slot.id,
                                  start: slot.start,
                                  end: slot.end,
                                });
                              }}
                              title="Click to edit time block"
                              className="inline-flex h-[33px] items-center rounded-[8px] border border-[#D8D5CF] bg-white px-3 font-sans text-[13px] font-medium text-[#18171D] transition-colors hover:border-[#ABA7A0]"
                            >
                              {formatSlotLabel(slot.start, slot.end)}
                            </button>
                          );
                        })}

                        {draftBlock?.dayId === row.id ? (
                          <TimeBlockEditor
                            dayLabel={row.day}
                            start={draftBlock.start}
                            end={draftBlock.end}
                            otherSlots={row.slots}
                            initialOpenField="start"
                            onChangeStart={(val) =>
                              setDraftBlock((prev) =>
                                prev ? { ...prev, start: val } : prev,
                              )
                            }
                            onChangeEnd={(val) =>
                              setDraftBlock((prev) =>
                                prev ? { ...prev, end: val } : prev,
                              )
                            }
                            onConfirm={handleConfirmDraftBlock}
                            onCancel={() => setDraftBlock(null)}
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleStartAddBlock(row)}
                            aria-label={`Add time block for ${row.day}`}
                            className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-[8px] border border-[#E6E3DE] bg-white font-sans text-[16px] text-[#353241] transition-colors hover:border-[#ABA7A0] hover:text-[#18171D]"
                          >
                            +
                          </button>
                        )}
                      </div>
                    ) : (
                      <span className="font-sans text-[13px] text-[#A09FA8]">
                        Unavailable
                      </span>
                    )}
                  </div>

                  <div
                    className="relative self-end sm:self-center"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setCopySourceId((current) =>
                          current === row.id ? null : row.id,
                        )
                      }
                      disabled={!row.enabled || row.slots.length === 0}
                      className={`font-sans text-[12px] transition-colors ${
                        copySourceId === row.id
                          ? 'font-semibold text-[#18171D]'
                          : row.enabled && row.slots.length > 0
                            ? 'font-medium text-[#8A8A96] hover:text-[#18171D]'
                            : 'cursor-default font-medium text-[#C2C0C8]'
                      }`}
                    >
                      {copiedDayId === row.id ? 'Copied' : 'Copy'}
                    </button>

                    {copySourceId === row.id && (
                      <CopyHoursPopover
                        sourceRow={row}
                        weeklyHours={weeklyHours}
                        summaryText={row.slots
                          .map((s) => formatSlotLabel(s.start, s.end))
                          .join(', ')}
                        onCancel={() => setCopySourceId(null)}
                        onApply={(targetIds) => handleApplyCopyHours(row, targetIds)}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom info banner */}
            <div className="mt-5 flex items-start gap-2.5 rounded-[10px] bg-[#F5F6F9] px-4 py-3.5">
              <img
                src={shieldIcon}
                alt=""
                aria-hidden="true"
                className="mt-0.5 h-[14px] w-[14px] shrink-0 object-contain"
              />
              <p className="font-sans text-[12px] leading-[17px] text-[#5F5F69]">
                Changes to your hours only apply to new bookings — calls already booked won&apos;t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
              </p>
            </div>
          </section>

          {/* Right Column */}
          <div className="flex w-full shrink-0 flex-col gap-4 xl:w-[360px]">
            {/* Unavailable days card */}
            <section className="rounded-[14px] border border-[#E2E0E6] bg-white p-5">
              <h2 className="font-sans text-[15px] leading-[21px] font-semibold text-[#18171D]">
                Unavailable days
              </h2>
              <p className="mt-1 font-sans text-[12px] leading-[17px] text-[#5F5F69]">
                No one can book you on these days. If your AI agent is on, it still takes brand calls.
              </p>

              {unavailableDays.length > 0 && (
                <div className="mt-3.5 flex flex-col gap-2">
                  {unavailableDays.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-[10px] bg-[#F5F6F9] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex min-w-[38px] flex-col items-center">
                          <span className="font-sans text-[10px] leading-[12px] font-medium tracking-[0.04em] text-[#6C6C77]">
                            {item.month}
                          </span>
                          <span className="font-sans text-[13px] leading-[16px] font-semibold text-[#18171D]">
                            {item.dates}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-sans text-[13px] leading-[17px] font-medium text-[#18171D]">
                            {item.title}
                          </p>
                          <p className="font-sans text-[12px] leading-[16px] text-[#6C6C77]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveUnavailable(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#E7E6EC]"
                      >
                        <img
                          src={crossIcon}
                          alt=""
                          aria-hidden="true"
                          className="h-[10px] w-[10px] object-contain"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowAddUnavailableModal(true)}
                className="mt-3.5 h-[36px] w-full rounded-[8px] border border-[#E2E0E6] bg-white font-sans text-[13px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
              >
                Add unavailable days
              </button>
            </section>

            {/* Booking rules card */}
            <section className="rounded-[14px] border border-[#E2E0E6] bg-white p-5">
              <h2 className="font-sans text-[15px] leading-[21px] font-semibold text-[#18171D]">
                Booking rules
              </h2>
              <p className="mt-1 font-sans text-[12px] leading-[17px] text-[#5F5F69]">
                Recommended settings — most creators keep these.
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-[13px] text-[#18171D]">
                    Break between calls
                  </span>
                  <CompactSelect
                    ariaLabel="Break between calls"
                    variant="subtle"
                    size="sm"
                    value={bookingRules.breakMinutes}
                    onChange={(val) => handleRuleChange('breakMinutes', val)}
                    options={BREAK_OPTIONS}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-[13px] text-[#18171D]">
                    Notice before a booking
                  </span>
                  <CompactSelect
                    ariaLabel="Notice before a booking"
                    variant="subtle"
                    size="sm"
                    value={bookingRules.minNotice}
                    onChange={(val) => handleRuleChange('minNotice', val)}
                    options={NOTICE_OPTIONS}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-[13px] text-[#18171D]">
                    Book up to
                  </span>
                  <CompactSelect
                    ariaLabel="Book up to"
                    variant="subtle"
                    size="sm"
                    value={bookingRules.bookingWindow}
                    onChange={(val) => handleRuleChange('bookingWindow', val)}
                    options={WINDOW_OPTIONS}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetRules}
                className="mt-4 font-sans text-[12px] font-semibold text-[#18171D] hover:underline"
              >
                Reset to recommended
              </button>
            </section>

            {/* Barter collaborations card */}
            <section className="rounded-[14px] border border-[#E2E0E6] bg-white p-5">
              <h2 className="font-sans text-[15px] leading-[21px] font-semibold text-[#18171D]">
                Barter collaborations
              </h2>
              <p className="mt-1 font-sans text-[12px] leading-[17px] text-[#5F5F69]">
                Whether brands can offer a product-exchange deal instead of a paid one — based on your Instagram follower count.
              </p>

              <div className="mt-3.5 flex items-center gap-2">
                <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#18171D]" />
                <span className="font-sans text-[12.5px] leading-[17px] font-semibold text-[#18171D]">
                  Available to you — under 10,000 Instagram followers
                </span>
              </div>

              <p className="mt-3 font-sans text-[12px] leading-[17px] text-[#5F5F69]">
                AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.
              </p>
            </section>
          </div>
        </div>
        )}
      </div>

      {/* Floating booking link pill */}
      <div className="fixed right-8 bottom-6 z-30 box-border flex h-[53px] items-center gap-2.5 rounded-full border border-[#E2E0E6] bg-white py-2 pr-2 pl-4 shadow-[0px_8px_24px_rgba(0,0,0,0.14)]">
        <img
          src={globeIcon}
          alt=""
          aria-hidden="true"
          className="h-[16px] w-[16px] shrink-0 object-contain"
        />
        <div className="flex flex-col">
          <p className="font-sans text-[11px] leading-[14px] font-medium text-[#5F5F69]">
            Your booking page
          </p>
          <p className="font-sans text-[13px] leading-[17px] font-semibold text-[#18171D]">
            creator.link/{handleSlug}
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopyBookingLink}
          className="inline-flex h-[35px] items-center justify-center rounded-full border border-[#E2E0E6] bg-white px-3.5 font-sans text-[13px] leading-[17px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
        >
          {copiedLink ? 'Copied!' : 'Copy'}
        </button>
        <button
          type="button"
          onClick={handleAttemptOpenBookingPage}
          className="inline-flex h-[33px] min-w-[84px] items-center justify-center gap-2 rounded-full bg-[#18171D] px-3.5 py-2 font-sans text-[13px] leading-[17px] font-semibold text-white transition-colors hover:bg-[#2E2D36]"
        >
          <span className="inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center">
            <img
              src={arrowOpenIcon}
              alt=""
              aria-hidden="true"
              className="h-[8px] w-[8px] object-contain"
            />
          </span>
          <span>Open</span>
        </button>
      </div>

      <AddUnavailableDaysModal
        isOpen={showAddUnavailableModal}
        onClose={() => setShowAddUnavailableModal(false)}
        existingUnavailable={unavailableDays}
        onAdd={handleAddUnavailableEntry}
      />

      <UnsavedChangesModal
        isOpen={Boolean(pendingExitAction) || externalLeaveRequested}
        title={
          pendingExitAction === 'tab:availability'
            ? 'Save changes to pricing?'
            : 'Save changes to availability?'
        }
        description={
          pendingExitAction === 'tab:pricing'
            ? 'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.'
            : pendingExitAction === 'tab:availability'
              ? 'You changed your pricing. Save it before you switch to Availability, or it’ll be lost.'
              : 'You changed your weekly hours. If you leave now, these changes won’t be saved.'
        }
        primaryLabel={
          pendingExitAction === 'tab:pricing'
            ? 'Save availability'
            : pendingExitAction === 'tab:availability'
              ? 'Save pricing'
              : 'Save and leave'
        }
        cancelLabel={
          pendingExitAction === 'tab:pricing'
            ? 'Stay on Availability'
            : pendingExitAction === 'tab:availability'
              ? 'Stay on Pricing'
              : 'Keep editing'
        }
        isSaving={isSaving}
        onKeepEditing={handleKeepEditing}
        onDiscard={handleDiscardAndLeave}
        onSaveAndLeave={handleSaveAndLeave}
      />

      <Toast
        isOpen={showSavedToast}
        variant="success"
        message="Availability saved · Your booked calls stay as they are"
      />
    </div>
  );
}
