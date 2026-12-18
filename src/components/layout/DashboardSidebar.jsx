import { Link, NavLink } from 'react-router';
import analyticsIcon from '../../assets/analytics.png';
import bookingsIcon from '../../assets/bookings.png';
import brandsWorkIcon from '../../assets/brands-work.png';
import dmAutomationIcon from '../../assets/dm-automation.png';
import dropTriangleIcon from '../../assets/drop-triangle.png';
import homeIcon from '../../assets/home.png';
import learnIcon from '../../assets/learn.png';
import messagesIcon from '../../assets/messages.png';
import postScheduleIcon from '../../assets/post-schedule.png';
import walletIcon from '../../assets/wallet.png';

const NAV_GROUPS = [
  {
    label: 'OVERVIEW',
    items: [
      { id: 'home', label: 'Home', icon: homeIcon, to: '/dashboard/home' },
      { id: 'bookings', label: 'Bookings', icon: bookingsIcon, to: '/dashboard/bookings' },
      { id: 'messages', label: 'Messages', icon: messagesIcon, to: '/dashboard/messages' },
      { id: 'analytics', label: 'Analytics', icon: analyticsIcon, to: '/dashboard/analytics' },
    ],
  },
  {
    label: 'MAIN',
    items: [
      {
        id: 'brands',
        label: 'Brands & Work',
        icon: brandsWorkIcon,
        badge: 3,
        to: '/dashboard/brands',
      },
      { id: 'dm-automation', label: 'DM Automation', icon: dmAutomationIcon, to: '/dashboard/dm-automation' },
      {
        id: 'scheduling',
        label: 'Scheduling Posts',
        icon: postScheduleIcon,
        to: '/dashboard/scheduling',
      },
    ],
  },
  {
    label: 'MORE',
    items: [
      { id: 'wallet', label: 'Wallet & Earnings', icon: walletIcon, to: '/dashboard/wallet' },
      { id: 'learn', label: 'Learn & Earn', icon: learnIcon, to: '/dashboard/learn' },
    ],
  },
];

function ChevronRightIcon({ className = 'w-3 h-3' }) {
  return (
    <img
      src={dropTriangleIcon}
      alt=""
      aria-hidden="true"
      className={`${className} -rotate-90 object-contain`}
    />
  );
}

function ChevronsUpDownIcon({ className = 'w-4 h-6' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex flex-col items-center justify-center gap-0.5 ${className}`}
    >
      <img
        src={dropTriangleIcon}
        alt=""
        className="h-2.5 w-2.5 rotate-180 object-contain"
      />
      <img
        src={dropTriangleIcon}
        alt=""
        className="h-2.5 w-2.5 object-contain"
      />
    </span>
  );
}

function getInitials(name, fallback = 'AK') {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Reusable Creator Dashboard sidebar matching C0 (alt) specification.
 */
export function DashboardSidebar({
  onSelectItem,
  onOpenWebsitePreview,
  creator = {},
  account = {
    name: 'Karina Dang',
    email: 'karinadang.design@gmail.com',
  },
}) {
  const username = creator.username || 'aanya';
  const creatorFullName = [creator.firstName, creator.lastName]
    .filter(Boolean)
    .join(' ')
    .trim();
  const websiteInitials = creatorFullName
    ? getInitials(creatorFullName, 'AK')
    : 'AK';
  const displayName = creatorFullName || account.name;
  const displayEmail = creator.email || account.email;
  const accountInitials = getInitials(displayName, 'KD');

  return (
    <aside className="box-border w-66.5 shrink-0 bg-[#F5F6F9] px-5 py-6 flex flex-col items-start gap-5 min-h-full">
      {/* Brand Row */}
      <div className="flex flex-row items-center gap-2 h-6">
        <span className="w-6 h-6 rounded-md bg-[#18171D] shrink-0" />
        <span className="font-geist font-semibold text-[16px] leading-6 text-[#353241]">
          Creators.app
        </span>
      </div>

      {/* YOUR WEBSITE */}
      <div className="w-full flex flex-col items-start gap-2">
        <div className="w-full pt-1 pb-1.5">
          <span className="font-geist font-normal text-[12px] leading-4 text-[#6C6C77]">
            YOUR WEBSITE
          </span>
        </div>

        <Link
          to="/customize"
          onClick={(event) => onOpenWebsitePreview?.(event)}
          className="box-border w-full h-14 px-3 bg-white border border-[#E2E0E6] hover:border-[#C8C5D0] rounded-xl flex flex-row items-center justify-between gap-2.5 transition-colors cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-[#2B2B2B] flex items-center justify-center font-manrope font-semibold text-[12px] leading-4 tracking-[0.01em] text-white shrink-0">
            {websiteInitials}
          </span>
          <span className="flex-1 min-w-0 truncate text-left font-manrope font-medium text-[13px] leading-4.5 text-[#353241]">
            creators.app/{username}
          </span>
          <ChevronRightIcon className="w-4 h-4 text-[#5F5F69] shrink-0" />
        </Link>
      </div>

      {/* Nav Groups */}
      <nav
        aria-label="Dashboard navigation"
        className="w-full flex flex-col gap-5"
      >
        {NAV_GROUPS.map((group) => (
          <div
            key={group.label}
            className="w-full flex flex-col items-start gap-0.5"
          >
            <div className="pt-1 pb-1.5 pl-2.5">
              <span className="font-geist font-normal text-[12px] leading-4 text-[#6C6C77]">
                {group.label}
              </span>
            </div>

            {group.items.map((item) => (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.id !== 'bookings'}
                onClick={(event) => onSelectItem?.(item.id, event)}
                className={({ isActive }) =>
                  `box-border w-full px-2.5 py-2.25 rounded-lg flex flex-row items-center justify-between gap-2.5 transition-colors cursor-pointer text-left ${
                    isActive
                      ? 'h-11 bg-white border border-[#E2E0E6]'
                      : 'h-10.5 bg-transparent border border-transparent hover:bg-white/60'
                  }`
                }
              >
                <span className="flex flex-row items-center gap-2.5 min-w-0">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 object-contain shrink-0"
                  />
                  <span className="font-geist font-normal text-[16px] leading-6 text-[#353241] truncate">
                    {item.label}
                  </span>
                </span>

                {item.badge !== undefined && (
                  <span className="w-4.5 h-4.5 rounded-full bg-[#E5484D] flex items-center justify-center font-geist font-normal text-[12px] leading-4 text-white shrink-0">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Account Block */}
      <button
        type="button"
        className="box-border w-full h-15.75 px-2.5 py-2.25 bg-white border border-[#E2E0E6] hover:border-[#C8C5D0] rounded-xl flex flex-row items-center justify-between gap-2 transition-colors cursor-pointer text-left"
      >
        <span className="w-8 h-8 rounded-full bg-[#2B2B2B] flex items-center justify-center font-manrope font-semibold text-[12px] leading-4 tracking-[0.01em] text-white shrink-0">
          {accountInitials}
        </span>

        <span className="flex-1 min-w-0 flex flex-col">
          <span className="font-manrope font-semibold text-[14px] leading-4.75 text-[#353241] truncate">
            {displayName}
          </span>
          <span className="font-manrope font-normal text-[11px] leading-3.75 text-[#6C6C77] truncate">
            {displayEmail}
          </span>
        </span>

        <ChevronsUpDownIcon className="w-4 h-6 text-[#5F5F69] shrink-0" />
      </button>
    </aside>
  );
}
