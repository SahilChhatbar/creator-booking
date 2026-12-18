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
    <div className="w-full max-w-[1174px] px-5 py-7 sm:px-[40px] sm:pt-[40px] sm:pb-[48px] flex flex-col items-start gap-[20px]">
      {/* Page Header */}
      <header className="w-full flex flex-col items-start gap-[4px]">
        <h1 className="font-geist font-semibold text-[28px] leading-[36px] text-[#18171D] m-0">
          Bookings
        </h1>
        <p className="font-geist font-normal text-[14px] leading-[18px] text-[#5F5F69] m-0">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>

      {/* Dark Intro Hero */}
      <section className="box-border w-full min-h-[404px] px-6 py-8 md:px-[56px] md:py-[52px] bg-[#18171D] rounded-[24px] flex flex-col xl:flex-row items-center justify-between gap-[40px] overflow-hidden relative">
        {/* Left Copy */}
        <div className="w-full xl:flex-1 flex flex-col items-start gap-[18px] relative z-10">
          <span className="font-geist font-semibold text-[12px] leading-[16px] tracking-[2px] text-[#AAA8B4] uppercase">
            BOOKINGS · 1:1 CALLS
          </span>

          <h2 className="font-geist font-semibold text-[30px] sm:text-[38px] leading-[38px] sm:leading-[46px] text-white max-w-[492px] m-0">
            Get paid for your time, and let brands come to you
          </h2>

          <p className="font-geist font-normal text-[16px] leading-[25px] text-[#C8C7D0] max-w-[520px] m-0">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>

          <div className="flex flex-row items-center gap-[10px]">
            <button
              type="button"
              onClick={onSetupBookings}
              className="h-[48px] px-[22px] py-[14px] rounded-[12px] bg-white hover:bg-[#F5F6F9] active:bg-[#E2E0E6] border-0 inline-flex flex-row items-center justify-center gap-[8px] cursor-pointer transition-colors"
            >
              <span className="font-geist font-semibold text-[15px] leading-[20px] text-[#18171D] whitespace-nowrap">
                Set up bookings
              </span>
              <img
                src={arrowOpenIcon}
                alt=""
                aria-hidden="true"
                className="w-[15px] h-[15px] object-contain brightness-0"
              />
            </button>
          </div>

          <p className="font-geist font-normal text-[13px] leading-[17px] text-[#9695A0] m-0">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        {/* Right Preview Visual */}
        <div className="relative w-[320px] sm:w-[360px] h-[270px] sm:h-[300px] shrink-0 flex items-center justify-center select-none">
          {/* Concentric Rings */}
          <div className="pointer-events-none absolute w-[420px] h-[420px] left-[20px] -top-[60px] rounded-full border-[1.5px] border-white/[0.07]" />
          <div className="pointer-events-none absolute w-[300px] h-[300px] left-[80px] top-0 rounded-full border-[1.5px] border-white/[0.09]" />
          <div className="pointer-events-none absolute w-[180px] h-[180px] left-[140px] top-[60px] rounded-full border-[1.5px] border-white/[0.12]" />

          {/* Tilted New Request Card */}
          <div className="relative z-10 w-[260px] bg-white rounded-[14px] p-[16px] shadow-[0px_8px_24px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] rotate-[3deg] -translate-x-2 -translate-y-4">
            <div className="flex flex-row items-center gap-[8px]">
              <span className="w-[24px] h-[24px] rounded-full bg-[#F5F6F9] flex items-center justify-center font-geist font-semibold text-[9px] leading-[12px] text-[#353241] shrink-0">
                P
              </span>
              <div className="flex-1 min-w-0 flex flex-col gap-[1px]">
                <span className="font-geist font-semibold text-[13px] leading-[17px] text-[#18171D] truncate">
                  Priya Sharma
                </span>
                <span className="font-geist font-normal text-[11px] leading-[14px] text-[#5F5F69] truncate">
                  Video · 30 min · Thu 4:00 PM
                </span>
              </div>
              <span className="font-geist font-semibold text-[13px] leading-[17px] text-[#18171D] shrink-0">
                ₹1,500
              </span>
            </div>

            {previewDecision ? (
              <div className="h-[35px] flex items-center justify-between px-2 rounded-[10px] bg-[#F5F6F9]">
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
              <div className="flex flex-row items-center gap-[6px]">
                <button
                  type="button"
                  onClick={() => setPreviewDecision('declined')}
                  className="flex-1 h-[35px] px-[14px] py-[8px] rounded-[10px] bg-white hover:bg-[#F5F6F9] border border-[#E2E0E6] font-geist font-semibold text-[13px] leading-[17px] text-[#18171D] cursor-pointer transition-colors"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDecision('accepted')}
                  className="flex-1 h-[33px] px-[14px] py-[8px] rounded-[10px] bg-[#18171D] hover:bg-[#2B2A33] border-0 font-geist font-semibold text-[13px] leading-[17px] text-white cursor-pointer transition-colors"
                >
                  Accept
                </button>
              </div>
            )}
          </div>

          {/* Floating Collab Tag */}
          <div className="absolute z-20 right-[12px] sm:right-[48px] bottom-[44px] sm:bottom-[64px] px-[10px] py-[6px] rounded-full bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.2)] inline-flex flex-row items-center gap-[6px]">
            <img
              src={brandsWorkIcon}
              alt=""
              aria-hidden="true"
              className="w-[12px] h-[12px] object-contain"
            />
            <span className="font-geist font-semibold text-[11px] leading-[14px] text-[#18171D] whitespace-nowrap">
              Nike wants a collab call
            </span>
          </div>
        </div>
      </section>

      {/* Get Started Checklist Card */}
      <section className="box-border w-full bg-white border border-[#E2E0E6] rounded-[20px] overflow-hidden flex flex-col">
        {/* Head */}
        <div className="w-full px-6 sm:px-[28px] py-[18px] border-b border-[#E2E0E6] flex flex-row flex-wrap items-center justify-between gap-[10px]">
          <span className="font-geist font-semibold text-[12px] leading-[16px] tracking-[1.6px] text-[#5F5F69] uppercase">
            GET STARTED · 2 STEPS · 2ND OPTIONAL
          </span>

          <div className="flex flex-row items-center gap-[10px]">
            <div className="flex flex-row items-center gap-[4px]">
              <span
                className={`w-[28px] h-[4px] rounded-[2px] ${
                  completedSteps >= 1 ? 'bg-[#18171D]' : 'bg-[#E2E0E6]'
                }`}
              />
              <span
                className={`w-[28px] h-[4px] rounded-[2px] ${
                  completedSteps >= 2 ? 'bg-[#18171D]' : 'bg-[#E2E0E6]'
                }`}
              />
            </div>
            <span className="font-geist font-medium text-[12px] leading-[16px] text-[#5F5F69]">
              {completedSteps} of 2 done
            </span>
          </div>
        </div>

        {/* Steps */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E0E6]">
          {/* Step 1 */}
          <div className="px-6 sm:px-[28px] pt-[24px] pb-[28px] flex flex-col items-start gap-[10px]">
            <span className="w-[30px] h-[30px] rounded-[8px] bg-[#F5F6F9] flex items-center justify-center font-geist font-semibold text-[13px] leading-[17px] text-[#353241]">
              1
            </span>

            <h3 className="font-geist font-semibold text-[17px] leading-[22px] text-[#18171D] m-0">
              Set your hours &amp; prices
            </h3>

            <p className="font-geist font-normal text-[14px] leading-[21px] text-[#5F5F69] m-0">
              Pick when people can book you and what each call costs — all on
              one page.
            </p>

            <div className="h-[4px]" />

            <button
              type="button"
              onClick={onSetHoursAndPrices ?? onSetupBookings}
              className="h-[33px] px-[14px] py-[8px] rounded-[10px] bg-[#18171D] hover:bg-[#2B2A33] border-0 inline-flex flex-row items-center justify-center gap-[8px] cursor-pointer transition-colors"
            >
              <img
                src={calendarIcon}
                alt=""
                aria-hidden="true"
                className="w-[14px] h-[14px] object-contain brightness-0 invert"
              />
              <span className="font-geist font-semibold text-[13px] leading-[17px] text-white whitespace-nowrap">
                Set hours &amp; prices
              </span>
            </button>
          </div>

          {/* Step 2 */}
          <div
            onClick={onConfigureAiCalls}
            className={`px-6 sm:px-[28px] pt-[24px] pb-[28px] flex flex-col items-start gap-[10px] ${
              onConfigureAiCalls ? 'cursor-pointer hover:bg-[#FAFAFC]' : ''
            }`}
          >
            <span className="w-[30px] h-[30px] rounded-[8px] bg-[#F5F6F9] flex items-center justify-center font-geist font-semibold text-[13px] leading-[17px] text-[#353241]">
              2
            </span>

            <div className="flex flex-row flex-wrap items-center gap-[8px]">
              <h3 className="font-geist font-semibold text-[17px] leading-[22px] text-[#18171D] m-0">
                Let AI take brand calls
              </h3>
              <span className="h-[22px] px-[10px] py-[4px] rounded-full bg-[#F5F6F9] inline-flex items-center font-geist font-medium text-[11px] leading-[14px] text-[#353241]">
                Optional
              </span>
            </div>

            <p className="font-geist font-normal text-[14px] leading-[21px] text-[#5F5F69] m-0">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
