const PAGE_HEADERS = {
  home: {
    titlePrefix: 'Good afternoon',
    subtitle: 'Here’s what’s happening with your page today.',
  },
  messages: {
    title: 'Messages',
    subtitle: 'Reply to direct messages from fans and brand partners.',
  },
  analytics: {
    title: 'Analytics',
    subtitle: 'Track page visits, call conversions, and audience growth.',
  },
  brands: {
    title: 'Brands & Work',
    subtitle: 'Review collaboration briefs and AI agent brand conversations.',
  },
  'dm-automation': {
    title: 'DM Automation',
    subtitle: 'Set up automated replies for comments and story mentions.',
  },
  scheduling: {
    title: 'Scheduling Posts',
    subtitle: 'Plan and queue upcoming posts across your channels.',
  },
  wallet: {
    title: 'Wallet & Earnings',
    subtitle: 'Monitor payouts, call revenue, and pending balances.',
  },
  learn: {
    title: 'Learn & Earn',
    subtitle: 'Guides and tips to grow bookings and brand partnerships.',
  },
};

/**
 * Placeholder dashboard view shown for non-Bookings sidebar items (also hosts C51 global notification).
 */
export function PlaceholderDashboardScreen({
  activeItem = 'home',
  creator = {},
}) {
  const firstName =
    creator.firstName ||
    (creator.username ? creator.username[0].toUpperCase() + creator.username.slice(1) : 'Aanya');
  const meta = PAGE_HEADERS[activeItem] || PAGE_HEADERS.home;
  const heading = meta.title || `${meta.titlePrefix}, ${firstName}`;

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto flex w-full max-w-293.5 flex-col gap-6 px-7 py-8 lg:pl-10 lg:pr-10">
        <div className="flex flex-col gap-6">
          <h1 className="font-sans text-[24px] leading-7.75 font-semibold tracking-[-0.02em] text-[#18171D]">
            {heading}
          </h1>
          <p className="font-sans text-[14px] leading-4.5 text-[#5F5F69]">
            {meta.subtitle}
          </p>
        </div>

        {/* Stat placeholders */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="flex h-27.5 flex-col items-start gap-2.5 rounded-[14px] border border-[#E2E0E6] bg-white p-5"
            >
              <span className="h-2.5 w-22.5 rounded-[5px] bg-[#D8D5CF]" />
              <span className="h-5.5 w-15 rounded-md bg-[#E2E0E6]" />
            </div>
          ))}
        </div>

        {/* Two-column card placeholders */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {[0, 1].map((panel) => (
            <div
              key={panel}
              className="flex h-95 flex-col items-start gap-3 rounded-[14px] border border-[#E2E0E6] bg-white p-5"
            >
              <span className="h-2.5 w-full max-w-[320px] rounded-[5px] bg-[#D8D5CF]" />
              <span className="h-2.5 w-55 rounded-[5px] bg-[#E2E0E6]" />
              <span className="h-2.5 w-full max-w-[320px] rounded-[5px] bg-[#E2E0E6]" />
              <span className="h-2.5 w-55 rounded-[5px] bg-[#E2E0E6]" />
              <span className="h-2.5 w-full max-w-[320px] rounded-[5px] bg-[#E2E0E6]" />
              <span className="h-2.5 w-55 rounded-[5px] bg-[#E2E0E6]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
