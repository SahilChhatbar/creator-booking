import { useState } from 'react';
import defaultAvatarImg from '../../assets/avatar.png';
import checkerImg from '../../assets/brand-mark.png';
import galleryImg from '../../assets/gallery.png';
import heroYogaImg from '../../assets/hero-image.png';
import verifiedImg from '../../assets/verified.png';

const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'];

const AUDIO_BAR_HEIGHTS = [
  3.3, 11.1, 15.2, 13.7, 7.3, 7.5, 13.8, 15.2, 10.9, 3.5, 11.2, 15.2, 13.6, 7.2,
  7.7, 13.9, 15.1, 10.8, 3.7, 11.4, 15.3, 13.5, 7, 7.9, 14, 15.1, 10.6, 3.9,
  11.5, 15.3, 13.4, 6.8, 8.1, 14.1,
];

const ANNOUNCEMENTS = [
  {
    badge: 'UPCOMING EVENT',
    title: 'Live Q&A: Building a Slow Morning Routine',
    date: 'Sun, Aug 24 · 7:00 PM',
  },
  {
    badge: 'NEW SERIES',
    title: '7-Day Mindful Mobility Challenge',
    date: 'Mon, Sep 1 · 8:00 AM',
  },
  {
    badge: 'WORKSHOP',
    title: 'Breathwork & Recovery Session',
    date: 'Sat, Sep 6 · 6:30 PM',
  },
];

function MediaTile({ iconSize = 'w-[11px] h-[11px]', overlay, children }) {
  return (
    <div className="relative w-full h-full bg-[#D0CECB] flex items-center justify-center overflow-hidden">
      <img
        src={galleryImg}
        alt=""
        aria-hidden="true"
        className={`${iconSize} object-contain opacity-80`}
      />
      {overlay}
      {children}
    </div>
  );
}

function LockSvg({ className = 'w-[7.5px] h-[7.5px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9 5.25H8.25V3.75a2.25 2.25 0 0 0-4.5 0v1.5H3a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75h6a.75.75 0 0 0 .75-.75V6A.75.75 0 0 0 9 5.25Zm-3.75-1.5a.75.75 0 0 1 1.5 0v1.5h-1.5v-1.5Z" />
    </svg>
  );
}

function SharePlaneSvg() {
  return (
    <svg
      className="w-[9px] h-[9px]"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12.5 1.5 6 8" />
      <path d="M12.5 1.5 8.5 12.5 6 8 1.5 5.5l11-4Z" />
    </svg>
  );
}

/**
 * Interactive preview of the Creator Website Home inside the Browser Chrome container.
 */
export function CreatorSitePreview({
  creator = {},
  accentColor = '#592EFF',
  fontFamily = 'Geist',
}) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [slideIndex, setSlideIndex] = useState(0);
  const [reminderSet, setReminderSet] = useState(false);

  const fullName =
    [creator.firstName, creator.lastName].filter(Boolean).join(' ').trim() ||
    'Maya Chen';
  const username = creator.username || 'aanya';
  const avatarSrc = creator.avatar || defaultAvatarImg;
  const activeSlide = ANNOUNCEMENTS[slideIndex] ?? ANNOUNCEMENTS[0];

  const showPublic = activeFilter === 'All' || activeFilter === 'Public';
  const showMembers =
    activeFilter === 'All' || activeFilter === 'Members Only';

  return (
    <div className="box-border w-full lg:w-[800px] h-[640px] lg:h-[763px] bg-white border border-[#E2E0E6] shadow-[0px_8px_24px_rgba(0,0,0,0.08)] rounded-[16px] overflow-hidden flex flex-col">
      {/* Chrome Bar */}
      <div className="h-[44px] bg-[#F1F0EC] px-[16px] flex flex-row items-center gap-[8px] shrink-0">
        <span className="w-[8px] h-[8px] rounded-full bg-[#D1D1D1]" />
        <span className="w-[8px] h-[8px] rounded-full bg-[#D1D1D1]" />
        <span className="w-[8px] h-[8px] rounded-full bg-[#D1D1D1]" />
        <div className="h-[25px] px-[12px] py-[5px] bg-white rounded-full flex items-center">
          <span className="font-sans font-normal text-[12px] leading-[15px] text-[#6C6C77]">
            creators.app/{username}
          </span>
        </div>
      </div>

      {/* Scrollable Site Content */}
      <div
        style={{ fontFamily: `"${fontFamily}", "Inter", sans-serif` }}
        className="flex-1 overflow-y-auto overflow-x-auto bg-white preview-scrollbar relative"
      >
        <div className="min-w-[791px] w-full bg-white flex flex-col">
          {/* Sticky Header */}
          <div className="sticky top-0 z-20 h-[39.55px] px-[22px] bg-white border-b border-[#E2E0E6] flex flex-row items-center justify-between">
            <div className="flex flex-row items-center gap-[18px] h-full">
              <span className="relative h-full flex items-center text-[8.8px] font-semibold text-[#353241]">
                Home
                <span className="absolute bottom-[10px] left-0 right-0 h-[1.1px] bg-[#353241]" />
              </span>
              <span className="text-[8.8px] font-semibold text-[#5F5F69]">
                Exclusive
              </span>
            </div>

            <div className="flex flex-row items-center gap-[8px]">
              <span className="text-[8.8px] font-semibold text-[#353241]">
                Log In
              </span>
              <span
                style={{ backgroundColor: accentColor }}
                className="px-[13px] py-[4.5px] rounded-[4.4px] text-[8.8px] font-semibold text-white leading-[13px]"
              >
                Join
              </span>
              <span className="w-[20px] h-[20px] rounded-full bg-[#FAFAF8] flex items-center justify-center text-[#353241]">
                <SharePlaneSvg />
              </span>
            </div>
          </div>

          {/* 3-Column Body */}
          <div className="px-[44px] py-[16.5px] flex flex-row items-start gap-[12.6px]">
            {/* Column 1: Profile + Highlights */}
            <div className="w-[211px] shrink-0 flex flex-col gap-[13.7px]">
              <div className="w-full bg-[#F1F0EC] rounded-[13.2px] pb-[14px] overflow-hidden flex flex-col items-center">
                <div className="relative w-full h-[220px] overflow-hidden rounded-t-[13.2px]">
                  <img
                    src={heroYogaImg}
                    alt="Creator hero"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-[110px]"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.6) 100%)',
                    }}
                  />
                </div>

                {/* Overlapping Avatar + Info */}
                <div className="-mt-[30px] relative z-10 w-full px-[12px] flex flex-col items-center gap-[8.2px]">
                  <div
                    style={{ borderColor: accentColor }}
                    className="w-[59.3px] h-[59.3px] rounded-full border-[1.65px] p-[2px] bg-white overflow-hidden"
                  >
                    <img
                      src={avatarSrc}
                      alt={fullName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>

                  <div className="flex flex-row items-center justify-center gap-[3.3px]">
                    <span className="font-semibold text-[12.1px] leading-[16px] text-[#353241]">
                      {fullName}
                    </span>
                    <img
                      src={verifiedImg}
                      alt="Verified"
                      className="w-[10.4px] h-[10.4px] object-contain"
                    />
                  </div>

                  <p className="text-[7.7px] leading-[10px] text-[#5F5F69] text-center m-0">
                    Yoga teacher &amp; wellness coach · slow living advocate.
                    Sharing what&apos;s helping me build a life that feels good,
                    one mindful step at a time{' '}
                    <span className="font-semibold text-[#353241]">
                      see more
                    </span>
                  </p>

                  <div className="w-full flex flex-row items-center gap-[5.5px]">
                    <span
                      style={{ backgroundColor: accentColor }}
                      className="flex-1 h-[27px] rounded-[4.4px] flex items-center justify-center font-semibold text-[8.8px] text-white"
                    >
                      Send Enquiry
                    </span>
                    <span className="flex-1 h-[26.4px] rounded-[6.6px] bg-white border-[0.55px] border-[#E2E0E6] flex items-center justify-center gap-[3px] font-semibold text-[8.8px] text-[#353241]">
                      <span>Connect</span>
                      <span className="text-[7px]">▾</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="w-full bg-[#F1F0EC] rounded-[8.8px] p-[6.6px] flex flex-col gap-[9.9px]">
                <span className="font-semibold text-[9.9px] leading-[13px] text-[#353241]">
                  Highlights
                </span>
                <div className="grid grid-cols-6 gap-[4.4px] w-full">
                  {HIGHLIGHTS.map((item) => (
                    <div
                      key={item}
                      className="flex flex-col items-center gap-[3.3px]"
                    >
                      <div className="w-full aspect-square rounded-[6.6px] overflow-hidden border border-[#E2E0E6]">
                        <img
                          src={checkerImg}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-medium text-[5.5px] leading-[7px] text-[#5F5F69] text-center">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Posts Feed */}
            <div className="w-[302px] shrink-0 flex flex-col gap-[7.7px]">
              {/* Filter Pills */}
              <div className="flex flex-row items-center gap-[5.5px]">
                {['All', 'Members Only', 'Public'].map((filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`px-[8.8px] py-[4.9px] rounded-[9.9px] font-semibold text-[7.7px] leading-[10px] cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#353241] text-white border border-transparent'
                          : 'bg-white text-[#5F5F69] border-[0.55px] border-[#E2E0E6] hover:border-[#C8C5D0]'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>

              <span className="font-semibold text-[8.2px] leading-[11px] text-[#353241]">
                Recent
              </span>

              {showPublic && (
                <>
                  {/* Post 1: 7-image grid */}
                  <div className="flex flex-col gap-[6.6px] pb-[8px] border-b border-[#F0EEEB]">
                    <div className="flex items-center gap-[5px] text-[7.1px] text-[#6C6C77]">
                      <span className="font-semibold">Pinned</span>
                      <span>1h ago</span>
                    </div>
                    <div className="w-full h-[186px] rounded-[8.8px] overflow-hidden grid grid-cols-[1.4fr_1fr] gap-[2px]">
                      <MediaTile iconSize="w-[13px] h-[13px]" />
                      <div className="grid grid-cols-2 grid-rows-2 gap-[2px]">
                        <MediaTile />
                        <MediaTile />
                        <MediaTile />
                        <MediaTile
                          overlay={
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center font-semibold text-[13.2px] text-white">
                              +3
                            </div>
                          }
                        />
                      </div>
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Sunday market haul + what&apos;s in my studio bag this
                      week
                    </p>
                  </div>

                  {/* Post 2: Text */}
                  <div className="flex flex-col gap-[4.4px] pb-[8px] border-b border-[#F0EEEB]">
                    <span className="text-[7.1px] text-[#6C6C77]">2h ago</span>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Three things I wish someone told me before my first year
                      of teaching yoga: your body will not look like your
                      students&apos; bodies, rest is a practice not a reward,
                      and the...
                    </p>
                    <span className="font-semibold text-[7.1px] text-[#18171D]">
                      see more
                    </span>
                  </div>

                  {/* Post 3: 3-image grid */}
                  <div className="flex flex-col gap-[6.6px] pb-[8px] border-b border-[#F0EEEB]">
                    <span className="text-[7.1px] text-[#6C6C77]">5h ago</span>
                    <div className="w-full h-[186px] rounded-[8.8px] overflow-hidden grid grid-cols-[1.4fr_1fr] gap-[2px]">
                      <MediaTile iconSize="w-[13px] h-[13px]" />
                      <div className="grid grid-rows-2 gap-[2px]">
                        <MediaTile iconSize="w-[13px] h-[13px]" />
                        <MediaTile iconSize="w-[13px] h-[13px]" />
                      </div>
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Studio shoot
                    </p>
                  </div>

                  {/* Post 4: Portrait Reel */}
                  <div className="flex flex-col gap-[6.6px] pb-[8px] border-b border-[#F0EEEB]">
                    <span className="text-[7.1px] text-[#6C6C77]">18h ago</span>
                    <div className="w-full flex justify-center">
                      <div className="relative w-[136px] h-[241px] rounded-[8.8px] bg-[#242429] flex items-center justify-center">
                        <div className="w-[28.5px] h-[28.5px] rounded-full bg-white/90 flex items-center justify-center text-[#353241] pl-[2px] text-[10px]">
                          ▶
                        </div>
                        <span className="absolute bottom-[7px] right-[7px] px-[5px] py-[2px] rounded-[3.8px] bg-black/55 font-semibold text-[6.6px] text-white">
                          0:48
                        </span>
                      </div>
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Quick tip: reset your breath before a hard set
                    </p>
                  </div>

                  {/* Post 5: New Post */}
                  <div className="flex flex-col gap-[4.4px] pb-[8px] border-b border-[#F0EEEB]">
                    <div className="flex items-center justify-between">
                      <span className="text-[7.1px] text-[#6C6C77]">
                        20h ago
                      </span>
                      <span className="px-[5px] py-[2px] rounded-[3.8px] bg-[#E6ECFF] font-semibold text-[6px] text-[#3753CA]">
                        New Post
                      </span>
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      “Zone 2 cardio this week — who&apos;s in?”
                    </p>
                  </div>
                </>
              )}

              {showMembers && (
                <>
                  {/* Post 6: PPV 16:9 */}
                  <div className="flex flex-col gap-[6.6px] pb-[8px] border-b border-[#F0EEEB]">
                    <div className="flex items-center justify-between">
                      <span className="text-[7.1px] text-[#6C6C77]">
                        2 days ago
                      </span>
                      <span className="inline-flex items-center gap-[2.2px] px-[5px] py-[2px] rounded-[3.8px] bg-[#FCE9E9] font-semibold text-[6px] text-[#9C2227]">
                        <LockSvg className="w-[6px] h-[6px]" />
                        <span>PPV</span>
                      </span>
                    </div>
                    <div className="relative w-full h-[170px] rounded-[8.8px] bg-[#242429] overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-black/40" />
                      <span className="absolute top-[8.8px] left-[8.8px] px-[5px] py-[2px] rounded-[3.8px] bg-black/55 font-semibold text-[6.6px] text-white">
                        16:9
                      </span>
                      <span className="relative z-10 inline-flex items-center gap-[3.3px] px-[8.8px] py-[5.5px] rounded-[5.5px] bg-white font-semibold text-[7.7px] text-[#353241]">
                        <LockSvg />
                        <span>Unlock · ₹99</span>
                      </span>
                      <span className="absolute bottom-[8.8px] right-[8.8px] px-[5px] py-[2px] rounded-[3.8px] bg-black/55 font-semibold text-[6.6px] text-white">
                        0:32
                      </span>
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Full studio walkthrough + gear list (members bonus cut)
                    </p>
                  </div>

                  {/* Post 8: Members Multi-image */}
                  <div className="flex flex-col gap-[6.6px] pb-[8px] border-b border-[#F0EEEB]">
                    <div className="flex items-center justify-between">
                      <span className="text-[7.1px] text-[#6C6C77]">
                        4 days ago
                      </span>
                      <span className="px-[5px] py-[2px] rounded-[3.8px] bg-[#FCF2E0] font-semibold text-[6px] text-[#8A5B0A]">
                        Members
                      </span>
                    </div>
                    <div className="w-full h-[186px] rounded-[8.8px] overflow-hidden grid grid-cols-[1.4fr_1fr] gap-[2px]">
                      <MediaTile
                        iconSize="w-[13px] h-[13px]"
                        overlay={
                          <div className="absolute inset-0 bg-black/42 flex items-center justify-center">
                            <span className="inline-flex items-center gap-[3.3px] px-[8.8px] py-[5.5px] rounded-[5.5px] bg-white font-semibold text-[7.7px] text-[#353241]">
                              <LockSvg />
                              <span>Unlock · ₹99</span>
                            </span>
                          </div>
                        }
                      />
                      <div className="grid grid-cols-2 grid-rows-2 gap-[2px]">
                        <MediaTile
                          overlay={<div className="absolute inset-0 bg-black/42" />}
                        />
                        <MediaTile
                          overlay={<div className="absolute inset-0 bg-black/42" />}
                        />
                        <MediaTile
                          overlay={<div className="absolute inset-0 bg-black/42" />}
                        />
                        <MediaTile
                          overlay={<div className="absolute inset-0 bg-black/42" />}
                        />
                      </div>
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Behind the scenes prepping for next month&apos;s workshop
                    </p>
                  </div>
                </>
              )}

              {showPublic && (
                <>
                  {/* Post 7: Poll */}
                  <div className="flex flex-col gap-[5.5px] pb-[8px] border-b border-[#F0EEEB]">
                    <span className="text-[7.1px] text-[#6C6C77]">2d ago</span>
                    {[
                      { label: 'HIIT', pct: '62%', width: '65%' },
                      { label: 'Yoga Flow', pct: '38%', width: '40%' },
                    ].map((opt) => (
                      <div
                        key={opt.label}
                        className="relative w-full h-[22px] rounded-[5.5px] bg-[#F0EEEB] overflow-hidden flex items-center justify-between px-[7.7px]"
                      >
                        <div
                          className="absolute inset-y-0 left-0 rounded-[5.5px]"
                          style={{
                            width: opt.width,
                            backgroundColor: `${accentColor}24`,
                          }}
                        />
                        <span className="relative z-10 font-medium text-[7.7px] text-[#353241]">
                          {opt.label}
                        </span>
                        <span className="relative z-10 font-semibold text-[7.1px] text-[#5F5F69]">
                          {opt.pct}
                        </span>
                      </div>
                    ))}
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Which workout style should I cover next week?
                    </p>
                  </div>

                  {/* Post 9: Audio */}
                  <div className="flex flex-col gap-[6.6px] pb-[8px] border-b border-[#F0EEEB]">
                    <span className="text-[7.1px] text-[#6C6C77]">4d ago</span>
                    <div className="w-full h-[33px] rounded-[7.7px] bg-[#F0EEEB] px-[6px] flex items-center justify-between gap-[8px]">
                      <span className="w-[21px] h-[21px] rounded-full bg-[#353241] text-white text-[7px] flex items-center justify-center pl-[1px] shrink-0">
                        ▶
                      </span>
                      <div className="flex-1 flex items-center gap-[2.7px]">
                        {AUDIO_BAR_HEIGHTS.map((h, idx) => (
                          <span
                            key={idx}
                            className="w-[1.65px] rounded-full bg-[#6C6C77]"
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>
                      <span className="font-semibold text-[7.1px] text-[#5F5F69] pr-[4px]">
                        1:12
                      </span>
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Voice note: staying consistent when motivation dips
                    </p>
                  </div>

                  {/* Post 10: Photo */}
                  <div className="flex flex-col gap-[6.6px] pb-[8px]">
                    <span className="text-[7.1px] text-[#6C6C77]">6d ago</span>
                    <div className="w-full h-[153px] rounded-[8.8px] overflow-hidden border border-[#F0EEEB]">
                      <img
                        src={checkerImg}
                        alt="Morning routine flatlay"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-medium text-[8.8px] leading-[11px] text-[#353241] m-0">
                      Morning routine flatlay
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Column 3: Announcements + Subscriptions */}
            <div className="w-[165px] shrink-0 flex flex-col gap-[14px]">
              {/* Announcement Carousel */}
              <div className="flex flex-col items-center gap-[4.4px]">
                <div
                  className="relative w-full h-[154px] rounded-[13.2px] p-[11px] overflow-hidden flex flex-col justify-between"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor} 0%, #1F192F 71.43%)`,
                  }}
                >
                  <div className="absolute w-[121px] h-[121px] -right-[44px] -top-[44px] rounded-full bg-white/10" />

                  <div className="relative z-10 inline-flex self-start items-center gap-[3.3px] px-[5.5px] py-[2.7px] rounded-[4.4px] bg-white/15">
                    <span className="w-[3.3px] h-[3.3px] rounded-full bg-[#FF6666]" />
                    <span className="font-semibold text-[6px] leading-[8px] text-white">
                      {activeSlide.badge}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col gap-[4px]">
                    <p className="font-semibold text-[11px] leading-[14px] text-white m-0">
                      {activeSlide.title}
                    </p>
                    <span className="text-[7.1px] leading-[9px] text-white/75">
                      {activeSlide.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReminderSet((prev) => !prev)}
                      className="mt-[2px] self-start px-[8.8px] py-[4.9px] rounded-[5.5px] bg-white font-semibold text-[7.1px] leading-[9px] text-[#353241] border-0 cursor-pointer"
                    >
                      {reminderSet ? 'Reminder Set ✓' : 'Set Reminder'}
                    </button>
                  </div>
                </div>

                {/* Carousel Dots */}
                <div className="flex items-center gap-[3.3px]">
                  {ANNOUNCEMENTS.map((item, idx) => (
                    <button
                      key={item.title}
                      type="button"
                      aria-label={`Announcement ${idx + 1}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-[3.3px] rounded-full border-0 p-0 cursor-pointer transition-all ${
                        idx === slideIndex
                          ? 'w-[8.8px] bg-[#353241]'
                          : 'w-[3.3px] bg-[#E2E0E6]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Subscriptions */}
              <div className="flex flex-col gap-[7.1px]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[9.9px] text-[#353241]">
                    Subscriptions
                  </span>
                  <span className="font-semibold text-[7.1px] text-[#18171D]">
                    View all ›
                  </span>
                </div>

                {[
                  {
                    name: 'Community',
                    price: '₹199',
                    desc: 'Community posts & Lives',
                  },
                  {
                    name: 'Inner Circle',
                    price: '₹599',
                    desc: 'Everything + 1:1 access',
                  },
                ].map((plan) => (
                  <div
                    key={plan.name}
                    className="w-full p-[11px] rounded-[8.8px] bg-[#F1F0EC] border-[0.55px] border-[#E2E0E6] flex flex-col gap-[5px]"
                  >
                    <span className="font-semibold text-[8.8px] leading-[11px] text-[#353241]">
                      {plan.name}
                    </span>
                    <div className="flex items-baseline gap-[1.5px]">
                      <span className="font-semibold text-[12.1px] leading-[16px] text-[#353241]">
                        {plan.price}
                      </span>
                      <span className="text-[7.1px] text-[#6C6C77]">/mo</span>
                    </div>
                    <span className="text-[7.1px] text-[#5F5F69]">
                      {plan.desc}
                    </span>
                    <span
                      style={{ backgroundColor: accentColor }}
                      className="mt-[2px] w-full h-[27px] rounded-[4.4px] flex items-center justify-center font-semibold text-[8.8px] text-white"
                    >
                      Subscribe
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-[4px]">
                <span className="px-[10px] py-[7px] rounded-full bg-[#353241] shadow-[0px_3.3px_8.8px_rgba(0,0,0,0.18)] font-semibold text-[7.7px] text-white">
                  ✦ Create your own website
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-[28px] lg:px-[44px] py-[16px] border-t border-[#E2E0E6] bg-white flex flex-col gap-[14px]">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[7.7px] text-[#5F5F69]">
                ⚡ Powered by Creator-O
              </span>
              <span className="font-semibold text-[7.7px] text-[#353241]">
                2.4K Subscribers
              </span>
            </div>
            <div className="h-[0.55px] bg-[#F0EEEB] w-full" />
            <div className="flex items-center justify-between">
              <span className="text-[7.1px] text-[#6C6C77]">
                © 2026 {fullName} · creators.app/{username}
              </span>
              <span className="px-[11px] py-[6px] rounded-[5.5px] bg-[#F1F0EC] border-[0.55px] border-[#E2E0E6] font-semibold text-[7.7px] text-[#353241]">
                Create your own website
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
