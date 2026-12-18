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
import {
  BREAK_OPTIONS,
  DEFAULT_AVAILABILITY_DATA,
  DEFAULT_CALL_PRICING,
  INITIAL_UNAVAILABLE,
  INITIAL_WEEKLY_HOURS,
  NOTICE_OPTIONS,
  RECOMMENDED_RULES,
  TIMEZONES,
  WINDOW_OPTIONS,
} from './bookingDefaults';
import { CopyHoursPopover } from './CopyHoursPopover';
import { TimeBlockEditor } from './TimeBlockEditor';
import { UnsavedChangesModal } from './UnsavedChangesModal';
import { suggestNextSlot } from './timeSlotUtils';

function cloneAvailability(data = DEFAULT_AVAILABILITY_DATA) {
  return {
    timezone: data.timezone || TIMEZONES[0],
    weeklyHours: (data.weeklyHours || INITIAL_WEEKLY_HOURS).map((row) => ({
      ...row,
      slots: (row.slots || []).map((slot) => ({ ...slot })),
    })),
    unavailableDays: (data.unavailableDays || INITIAL_UNAVAILABLE).map((item) => ({
      ...item,
    })),
    bookingRules: { ...(data.bookingRules || RECOMMENDED_RULES) },
    callPricing: { ...(data.callPricing || DEFAULT_CALL_PRICING) },
  };
}

function formatSlotLabel(start, end) {
  const startMeridiem = start.slice(-2);
  const endMeridiem = end.slice(-2);
  if (startMeridiem === endMeridiem) {
    return `${start.replace(/\s?(AM|PM)$/, '')} – ${end}`;
  }
  return `${start} – ${end}`;
}

function CurrencyCircleDollarIcon({ className = 'w-3.75 h-3.75' }) {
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
  initialAvailability = DEFAULT_AVAILABILITY_DATA,
  showTabs = true,
  showBarter = true,
  showFloatingLink = true,
  onBack,
  onSaved,
  onOpenBookingPage,
  onDirtyChange,
  externalLeaveRequested = false,
  onCancelExternalLeave,
  onConfirmExternalLeave,
}) {
  const initialSnapshot = cloneAvailability(initialAvailability);
  const [timezone, setTimezone] = useState(initialSnapshot.timezone);
  const [weeklyHours, setWeeklyHours] = useState(initialSnapshot.weeklyHours);
  const [editingSlot, setEditingSlot] = useState(null); // { dayId, slotId, start, end }
  const [draftBlock, setDraftBlock] = useState(null); // { dayId, start, end }
  const [copySourceId, setCopySourceId] = useState(null);
  const [copiedDayId, setCopiedDayId] = useState(null);

  const [unavailableDays, setUnavailableDays] = useState(initialSnapshot.unavailableDays);
  const [showAddUnavailableModal, setShowAddUnavailableModal] = useState(false);

  const [bookingRules, setBookingRules] = useState(initialSnapshot.bookingRules);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState('availability'); // 'availability' | 'pricing'
  const [callPricing, setCallPricing] = useState(initialSnapshot.callPricing);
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
    let nextWeeklyHours = weeklyHours;
    if (draftBlock) {
      const newSlot = {
        id: `${draftBlock.dayId}-${Date.now()}`,
        start: draftBlock.start,
        end: draftBlock.end,
      };
      nextWeeklyHours = weeklyHours.map((row) =>
        row.id === draftBlock.dayId
          ? { ...row, enabled: true, slots: [...row.slots, newSlot] }
          : row,
      );
      setWeeklyHours(nextWeeklyHours);
      setDraftBlock(null);
    }
    if (editingSlot) {
      nextWeeklyHours = nextWeeklyHours.map((row) =>
        row.id === editingSlot.dayId
          ? {
              ...row,
              slots: row.slots.map((slot) =>
                slot.id === editingSlot.slotId
                  ? { ...slot, start: editingSlot.start, end: editingSlot.end }
                  : slot,
              ),
            }
          : row,
      );
      setWeeklyHours(nextWeeklyHours);
      setEditingSlot(null);
    }
    const committedPayload = cloneAvailability({
      timezone,
      weeklyHours: nextWeeklyHours,
      unavailableDays,
      bookingRules,
      callPricing,
    });
    setCopySourceId(null);
    setHasUnsavedChanges(false);
    onDirtyChange?.(false);
    setIsSaving(true);
    setShowSavedToast(false);
    window.setTimeout(() => {
      setIsSaving(false);
      onSaved?.(committedPayload);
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
    const restored = cloneAvailability(initialAvailability);
    setTimezone(restored.timezone);
    setWeeklyHours(restored.weeklyHours);
    setUnavailableDays(restored.unavailableDays);
    setBookingRules(restored.bookingRules);
    setCallPricing(restored.callPricing);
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
    <div className="min-h-full bg-white">
      <div className="mx-auto flex w-full max-w-293.5 flex-col gap-6 px-5 pt-7 pb-18 sm:pl-8.25 sm:pr-9.75">
        {/* Back link */}
        <button
          type="button"
          onClick={handleAttemptBack}
          className="inline-flex h-4.25 self-start items-center gap-1.5 font-sans text-[13px] leading-4.25 font-medium text-[#5F5F69] transition-colors hover:text-[#18171D]"
        >
          <img
            src={backArrowIcon}
            alt=""
            aria-hidden="true"
            className="h-3.5 w-3.5 object-contain"
          />
          <span>Bookings</span>
        </button>

        {/* Page Header */}
        <div className="mt-px flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-sans text-[24px] leading-7.75 font-semibold tracking-[-0.02em] text-[#18171D]">
              {showTabs ? 'Availability & pricing' : 'Availability'}
            </h1>
            <p className="mt-1 font-sans text-[13px] leading-4.5 text-[#5F5F69]">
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
                  className="h-3.5 w-3.5 object-contain"
                />
              }
              className="min-w-45"
            />

            <button
              type="button"
              onClick={handleSaveAvailability}
              disabled={!canSave || isSaving}
              className={`inline-flex h-10 items-center justify-center rounded-[10px] px-4.5 font-sans text-[14px] leading-4.5 font-semibold whitespace-nowrap transition-colors ${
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
        {showTabs && (
          <div
            role="tablist"
            aria-label="Availability and pricing sections"
            className="inline-flex h-11.5 min-w-63.25 self-start items-center gap-1 rounded-xl border border-[#E2E0E6] bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'availability'}
              onClick={() => handleSelectTab('availability')}
              className={`inline-flex h-9 min-w-33.5 items-center justify-center gap-2 rounded-[9px] px-4.5 font-sans text-[14px] leading-4.5 transition-colors ${
                activeTab === 'availability'
                  ? 'bg-[#18171D] font-semibold text-white'
                  : 'font-medium text-[#5F5F69] hover:text-[#18171D]'
              }`}
            >
              <img
                src={calendarIcon}
                alt=""
                aria-hidden="true"
                className={`h-3.75 w-3.75 object-contain ${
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
              className={`inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-[9px] px-4.5 font-sans text-[14px] leading-4.5 transition-colors ${
                activeTab === 'pricing'
                  ? 'bg-[#18171D] font-semibold text-white'
                  : 'font-medium text-[#5F5F69] hover:text-[#18171D]'
              }`}
            >
              <CurrencyCircleDollarIcon className="h-3.75 w-3.75" />
              <span>Pricing</span>
            </button>
          </div>
        )}

        {showTabs && activeTab === 'pricing' ? (
          <div className="-mt-px grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Video Call Pricing */}
            <section className="rounded-[14px] border border-[#E2E0E6] bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-sans text-[16px] leading-5.5 font-semibold text-[#18171D]">
                    1:1 Video call
                  </h2>
                  <p className="mt-1 font-sans text-[13px] leading-4.5 text-[#5F5F69]">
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
                  <div className="mt-1.5 flex h-9.5 items-center gap-1.5 rounded-[10px] border border-[#E2E0E6] bg-white px-3 focus-within:border-[#18171D]">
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
                      className="h-3.75 w-3.75 object-contain"
                    />
                    <h2 className="font-sans text-[16px] leading-5.5 font-semibold text-[#18171D]">
                      1:1 Voice call
                    </h2>
                  </div>
                  <p className="mt-1 font-sans text-[13px] leading-4.5 text-[#5F5F69]">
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
                  <div className="mt-1.5 flex h-9.5 items-center gap-1.5 rounded-[10px] border border-[#E2E0E6] bg-white px-3 focus-within:border-[#18171D]">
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
        <div className={`flex w-full flex-col items-start gap-5.5 xl:flex-row ${showTabs ? '-mt-px' : ''}`}>
          {/* Left Column: Weekly hours */}
          <section className="box-border flex w-full min-w-0 flex-1 flex-col gap-4 rounded-[14px] border border-[#E2E0E6] bg-white p-6 xl:max-w-179.5">
            <div>
              <h2 className="font-sans text-[16px] leading-5.25 font-semibold text-[#18171D]">
                Weekly hours
              </h2>
              <p className="mt-1 font-sans text-[13px] leading-4.5 text-[#5F5F69]">
                Set when you&apos;re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
              </p>
            </div>

            <div className="divide-y divide-[#F0EFEA]">
              {weeklyHours.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-col gap-3 py-2.75 first:pt-2 last:pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                >
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                    <div className="flex shrink-0 items-center gap-4 pt-1.5">
                      <Checkbox
                        checked={row.enabled}
                        onChange={() => handleToggleDay(row.id)}
                        ariaLabel={`Toggle ${row.day}`}
                        className="h-5! w-5!"
                      />
                      <span
                        className={`w-25 shrink-0 font-sans text-[14px] leading-4.5 font-medium ${
                          row.enabled ? 'text-[#18171D]' : 'text-[#A09FA8]'
                        }`}
                      >
                        {row.day}
                      </span>
                    </div>

                    {row.enabled ? (
                      <div className="flex flex-1 flex-col items-start gap-2">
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
                                className="inline-flex h-8.25 items-center rounded-lg border border-[#D8D5CF] bg-white px-3 font-sans text-[13px] font-medium text-[#18171D] transition-colors hover:border-[#ABA7A0]"
                              >
                                {formatSlotLabel(slot.start, slot.end)}
                              </button>
                            );
                          })}

                          {draftBlock?.dayId !== row.id && (
                            <button
                              type="button"
                              onClick={() => handleStartAddBlock(row)}
                              aria-label={`Add time block for ${row.day}`}
                              className="inline-flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-[#E6E3DE] bg-white font-sans text-[16px] text-[#353241] transition-colors hover:border-[#ABA7A0] hover:text-[#18171D]"
                            >
                              +
                            </button>
                          )}
                        </div>

                        {draftBlock?.dayId === row.id && (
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
                        )}
                      </div>
                    ) : (
                      <span className="pt-1.5 font-sans text-[13px] leading-4.25 text-[#A09FA8]">
                        Unavailable
                      </span>
                    )}
                  </div>

                  <div
                    className="relative shrink-0 self-end pt-2 sm:self-start"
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
                      className={`font-sans text-[12px] leading-4 transition-colors ${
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
            <div className="flex items-start gap-2.5 rounded-[10px] bg-[#F5F6F9] px-4 py-3.5">
              <img
                src={shieldIcon}
                alt=""
                aria-hidden="true"
                className="mt-0.5 h-3.5 w-3.5 shrink-0 object-contain"
              />
              <p className="font-sans text-[12px] leading-4.25 text-[#5F5F69]">
                Changes to your hours only apply to new bookings — calls already booked won&apos;t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
              </p>
            </div>
          </section>

          {/* Right Column */}
          <div className="flex w-full shrink-0 flex-col gap-3.5 xl:w-90.5">
            {/* Unavailable days card */}
            <section className="box-border flex min-h-55.5 flex-col justify-between gap-3 rounded-[14px] border border-[#E2E0E6] bg-white p-5">
              <div>
                <h2 className="font-sans text-[15px] leading-5 font-semibold text-[#18171D]">
                  Unavailable days
                </h2>
                <p className="mt-1 font-sans text-[12px] leading-4.25 text-[#5F5F69]">
                  No one can book you on these days. If your AI agent is on, it still takes brand calls.
                </p>
              </div>

              {unavailableDays.length > 0 && (
                <div className="flex flex-col gap-2">
                  {unavailableDays.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-[10px] bg-[#F5F6F9] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex min-w-9.5 flex-col items-center">
                          <span className="font-sans text-[10px] leading-3 font-medium tracking-[0.04em] text-[#6C6C77]">
                            {item.month}
                          </span>
                          <span className="font-sans text-[13px] leading-4 font-semibold text-[#18171D]">
                            {item.dates}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-sans text-[13px] leading-4.25 font-medium text-[#18171D]">
                            {item.title}
                          </p>
                          <p className="font-sans text-[12px] leading-4 text-[#6C6C77]">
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
                          className="h-2.5 w-2.5 object-contain"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowAddUnavailableModal(true)}
                className="h-8.75 w-full rounded-[10px] border border-[#E2E0E6] bg-white font-sans text-[13px] leading-4.25 font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
              >
                Add unavailable days
              </button>
            </section>

            {/* Booking rules card */}
            <section className="box-border flex min-h-64.75 flex-col justify-between gap-3.5 rounded-[14px] border border-[#E2E0E6] bg-white p-5">
              <div>
                <h2 className="font-sans text-[15px] leading-5 font-semibold text-[#18171D]">
                  Booking rules
                </h2>
                <p className="mt-1 font-sans text-[12px] leading-4.25 text-[#5F5F69]">
                  Recommended settings — most creators keep these.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-[13px] leading-4.25 text-[#18171D]">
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
                  <span className="font-sans text-[13px] leading-4.25 text-[#18171D]">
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
                  <span className="font-sans text-[13px] leading-4.25 text-[#18171D]">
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
                className="self-start font-sans text-[12px] leading-4 font-semibold text-[#18171D] hover:underline"
              >
                Reset to recommended
              </button>
            </section>

            {/* Barter collaborations card */}
            {showBarter && (
              <section className="box-border flex flex-col gap-2.5 rounded-[14px] border border-[#E2E0E6] bg-white p-5">
                <h2 className="font-sans text-[15px] leading-5 font-semibold text-[#18171D]">
                  Barter collaborations
                </h2>
                <p className="font-sans text-[12px] leading-4.25 text-[#5F5F69]">
                  Whether brands can offer a product-exchange deal instead of a paid one — based on your Instagram follower count.
                </p>

                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#18171D]" />
                  <span className="font-sans text-[12.5px] leading-4.25 font-semibold text-[#18171D]">
                    Available to you — under 10,000 Instagram followers
                  </span>
                </div>

                <p className="font-sans text-[12px] leading-4.25 text-[#5F5F69]">
                  AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.
                </p>
              </section>
            )}
          </div>
        </div>
        )}
      </div>

      {/* Floating booking link pill */}
      {showFloatingLink && !showSavedToast && (
        <div className="fixed right-8 bottom-6 z-30 box-border flex h-13.25 items-center gap-2.5 rounded-full border border-[#E2E0E6] bg-white py-2 pr-2 pl-4 shadow-[0px_8px_24px_rgba(0,0,0,0.14)]">
          <img
            src={globeIcon}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 shrink-0 object-contain"
          />
          <div className="flex flex-col">
            <p className="font-sans text-[11px] leading-3.5 font-medium text-[#5F5F69]">
              Your booking page
            </p>
            <p className="font-sans text-[13px] leading-4.25 font-semibold text-[#18171D]">
              creator.link/{handleSlug}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyBookingLink}
            className="inline-flex h-8.75 items-center justify-center rounded-full border border-[#E2E0E6] bg-white px-3.5 font-sans text-[13px] leading-4.25 font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
          >
            {copiedLink ? 'Copied!' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={handleAttemptOpenBookingPage}
            className="inline-flex h-8.25 min-w-21 items-center justify-center gap-2 rounded-full bg-[#18171D] px-3.5 py-2 font-sans text-[13px] leading-4.25 font-semibold text-white transition-colors hover:bg-[#2E2D36]"
          >
            <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
              <img
                src={arrowOpenIcon}
                alt=""
                aria-hidden="true"
                className="h-2 w-2 object-contain"
              />
            </span>
            <span>Open</span>
          </button>
        </div>
      )}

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
        className="bg-[#2E9260]! min-w-95.5 justify-center"
      />
    </div>
  );
}
