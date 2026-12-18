import { useState } from 'react';
import arrowOpenIcon from '../../assets/arrow-open.png';
import brandsWorkIcon from '../../assets/brands-work.png';
import calendarIcon from '../../assets/calendar.png';

/**
 * C0 (alt) — Bookings first-time intro screen (Header + Dark Hero + 2-Step Get Started).
 */
export function BookingsIntroScreen({
  onSetupBookings,
  onSetHoursAndPrices,
  onConfigureAiCalls,
}) {
  const [previewDecision, setPreviewDecision] = useState(null); // null | 'accepted' | 'declined'

  const completedSteps = 0;

  return (
    <div className="w-full max-w-293.5 px-5 py-7 sm:px-10 sm:pt-10 sm:pb-12 flex flex-col items-start gap-5">
      {/* Page Header */}
      <header className="w-full flex flex-col items-start gap-1">
        <h1 className="font-geist font-semibold text-[28px] leading-9 text-[#18171D] m-0">
          Bookings
        </h1>
        <p className="font-geist font-normal text-[14px] leading-4.5 text-[#5F5F69] m-0">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>

      {/* Dark Intro Hero */}
      <section className="box-border w-full min-h-101 px-6 py-8 md:px-14 md:py-13 bg-[#18171D] rounded-3xl flex flex-col xl:flex-row items-center justify-between gap-10 overflow-hidden relative">
        {/* Left Copy */}
        <div className="w-full xl:flex-1 flex flex-col items-start gap-4.5 relative z-10">
          <span className="font-geist font-semibold text-[12px] leading-4 tracking-[2px] text-[#AAA8B4] uppercase">
            BOOKINGS · 1:1 CALLS
          </span>

          <h2 className="font-geist font-semibold text-[30px] sm:text-[38px] leading-9.5 sm:leading-11.5 text-white max-w-123 m-0">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>

          <p className="font-geist font-normal text-[16px] leading-6.25 text-[#C8C7D0] max-w-130 m-0">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>

          <div className="flex flex-row items-center gap-2.5">
            <button
              type="button"
              onClick={onSetupBookings}
              className="h-12 min-w-46.25 px-5.5 py-3.5 rounded-xl bg-white hover:bg-[#F5F6F9] active:bg-[#E2E0E6] border-0 inline-flex flex-row items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span className="font-geist font-semibold text-[15px] leading-5 text-[#18171D] whitespace-nowrap">
                Set up bookings
              </span>
              <img
                src={arrowOpenIcon}
                alt=""
                aria-hidden="true"
                className="w-3.75 h-3.75 object-contain brightness-0"
              />
            </button>
          </div>

          <p className="font-geist font-normal text-[13px] leading-4.25 text-[#9695A0] m-0">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        {/* Right Preview Visual */}
        <div className="relative w-[320px] sm:w-90 h-67.5 sm:h-75 shrink-0 flex items-center justify-center select-none">
          {/* Concentric Rings */}
          <div className="pointer-events-none absolute w-105 h-105 left-5 -top-15 rounded-full border-[1.5px] border-white/[0.07]" />
          <div className="pointer-events-none absolute w-75 h-75 left-20 top-0 rounded-full border-[1.5px] border-white/9" />
          <div className="pointer-events-none absolute w-45 h-45 left-35 top-15 rounded-full border-[1.5px] border-white/12" />

          {/* Tilted New Request Card */}
          <div className="relative z-10 w-65 bg-white rounded-[14px] p-4 shadow-[0px_8px_24px_rgba(0,0,0,0.25)] flex flex-col gap-2.5 rotate-3 -translate-x-2 -translate-y-4">
            <div className="flex flex-row items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F5F6F9] flex items-center justify-center font-geist font-semibold text-[9px] leading-3 text-[#353241] shrink-0">
                P
              </span>
              <div className="flex-1 min-w-0 flex flex-col gap-px">
                <span className="font-geist font-semibold text-[13px] leading-4.25 text-[#18171D] truncate">
                  Priya Sharma
                </span>
                <span className="font-geist font-normal text-[11px] leading-3.5 text-[#5F5F69] truncate">
                  Video · 30 min · Thu 4:00 PM
                </span>
              </div>
              <span className="font-geist font-semibold text-[13px] leading-4.25 text-[#18171D] shrink-0">
                ₹1,500
              </span>
            </div>

            {previewDecision ? (
              <div className="h-8.75 flex items-center justify-between px-2 rounded-[10px] bg-[#F5F6F9]">
                <span className="font-geist font-semibold text-[12px] text-[#353241]">
                  {previewDecision === 'accepted'
                    ? 'Request accepted ✓'
                    : 'Request declined'}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewDecision(null)}
                  className="font-geist font-medium text-[11px] text-[#5F5F69] hover:text-[#18171D] bg-transparent border-0 cursor-pointer p-0 underline"
                >
                  Reset
                </button>
              </div>
            ) : (
              <div className="flex flex-row items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPreviewDecision('declined')}
                  className="flex-1 h-8.75 px-3.5 py-2 rounded-[10px] bg-white hover:bg-[#F5F6F9] border border-[#E2E0E6] font-geist font-semibold text-[13px] leading-4.25 text-[#18171D] cursor-pointer transition-colors"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDecision('accepted')}
                  className="flex-1 h-8.25 px-3.5 py-2 rounded-[10px] bg-[#18171D] hover:bg-[#2B2A33] border-0 font-geist font-semibold text-[13px] leading-4.25 text-white cursor-pointer transition-colors"
                >
                  Accept
                </button>
              </div>
            )}
          </div>

          {/* Floating Collab Tag */}
          <div className="absolute z-20 right-3 sm:right-12 bottom-11 sm:bottom-16 px-2.5 py-1.5 rounded-full bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.2)] inline-flex flex-row items-center gap-1.5">
            <img
              src={brandsWorkIcon}
              alt=""
              aria-hidden="true"
              className="w-3 h-3 object-contain"
            />
            <span className="font-geist font-semibold text-[11px] leading-3.5 text-[#18171D] whitespace-nowrap">
              Nike wants a collab call
            </span>
          </div>
        </div>
      </section>

      {/* Get Started Checklist Card */}
      <section className="box-border w-full bg-white border border-[#E2E0E6] rounded-[20px] overflow-hidden flex flex-col">
        {/* Head */}
        <div className="w-full px-6 sm:px-7 py-4.5 border-b border-[#E2E0E6] flex flex-row flex-wrap items-center justify-between gap-2.5">
          <span className="font-geist font-semibold text-[12px] leading-4 tracking-[1.6px] text-[#5F5F69] uppercase">
            GET STARTED · 2 STEPS · 2ND OPTIONAL
          </span>

          <div className="flex flex-row items-center gap-2.5">
            <div className="flex flex-row items-center gap-1">
              <span
                className={`w-7 h-1 rounded-xs ${
                  completedSteps >= 1 ? 'bg-[#18171D]' : 'bg-[#E2E0E6]'
                }`}
              />
              <span
                className={`w-7 h-1 rounded-xs ${
                  completedSteps >= 2 ? 'bg-[#18171D]' : 'bg-[#E2E0E6]'
                }`}
              />
            </div>
            <span className="font-geist font-medium text-[12px] leading-4 text-[#5F5F69]">
              {completedSteps} of 2 done
            </span>
          </div>
        </div>

        {/* Steps */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E0E6]">
          {/* Step 1 */}
          <div className="px-6 sm:px-7 pt-6 pb-7 flex flex-col items-start gap-2.5">
            <span className="w-7.5 h-7.5 rounded-lg bg-[#F5F6F9] flex items-center justify-center font-geist font-semibold text-[13px] leading-4.25 text-[#353241]">
              1
            </span>

            <h3 className="font-geist font-semibold text-[17px] leading-5.5 text-[#18171D] m-0">
              Set your hours &amp; prices
            </h3>

            <p className="font-geist font-normal text-[14px] leading-5.25 text-[#5F5F69] m-0">
              Pick when people can book you and what each call costs — all on
              one page.
            </p>

            <div className="h-1" />

            <button
              type="button"
              onClick={onSetHoursAndPrices ?? onSetupBookings}
              className="h-8.25 px-3.5 py-2 rounded-[10px] bg-[#18171D] hover:bg-[#2B2A33] border-0 inline-flex flex-row items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <img
                src={calendarIcon}
                alt=""
                aria-hidden="true"
                className="w-3.5 h-3.5 object-contain brightness-0 invert"
              />
              <span className="font-geist font-semibold text-[13px] leading-4.25 text-white whitespace-nowrap">
                Set hours &amp; prices
              </span>
            </button>
          </div>

          {/* Step 2 */}
          <div
            onClick={onConfigureAiCalls}
            className={`px-6 sm:px-7 pt-6 pb-7 flex flex-col items-start gap-2.5 ${
              onConfigureAiCalls ? 'cursor-pointer hover:bg-[#FAFAFC]' : ''
            }`}
          >
            <span className="w-7.5 h-7.5 rounded-lg bg-[#F5F6F9] flex items-center justify-center font-geist font-semibold text-[13px] leading-4.25 text-[#353241]">
              2
            </span>

            <div className="flex flex-row flex-wrap items-center gap-2">
              <h3 className="font-geist font-semibold text-[17px] leading-5.5 text-[#18171D] m-0">
                Let AI take brand calls
              </h3>
              <span className="h-5.5 px-2.5 py-1 rounded-full bg-[#F5F6F9] inline-flex items-center font-geist font-medium text-[11px] leading-3.5 text-[#353241]">
                Optional
              </span>
            </div>

            <p className="font-geist font-normal text-[14px] leading-5.25 text-[#5F5F69] m-0">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
