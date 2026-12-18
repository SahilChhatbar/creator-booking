import { Link } from 'react-router';
import { Button } from '../ui';

const DEFAULT_NAV_ITEMS = [
  { label: 'Nav 1', href: '#nav-1' },
  { label: 'Nav 2', href: '#nav-2' },
  { label: 'Nav 3', href: '#nav-3' },
  { label: 'Nav 4', href: '#nav-4' },
];

/**
 * Top navigation bar matching the Figma lo-fi header specification.
 */
export function Navbar({
  navItems = DEFAULT_NAV_ITEMS,
  onSignInClick,
  onCtaClick,
}) {
  return (
    <header className="w-full bg-[#F5F5F5]">
      <div className="w-full max-w-[1440px] mx-auto px-6 py-4 h-[65px] flex flex-row items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="Home"
          className="block w-[110px] h-[24px] bg-[#BFBFBF] shrink-0"
        />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-row items-center p-0 gap-[32px] w-[250px] h-[17px] bg-white shrink-0"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to ?? item.href}
              className="text-[14px] leading-[17px] font-normal text-[#737373] hover:text-[#1E1E1E] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-row items-center justify-end gap-4 sm:gap-[24px] lg:w-[466.67px] h-[33px] shrink-0">
          <Button
            variant="ghost"
            color="dark"
            size="sm"
            className="px-0 py-0 h-[17px] hover:bg-transparent active:bg-transparent hover:opacity-70"
            onClick={onSignInClick}
          >
            Sign In
          </Button>
          <Button
            variant="primary"
            color="dark"
            size="sm"
            onClick={onCtaClick}
          >
            Join as a Creator
          </Button>
        </div>
      </div>
    </header>
  );
}
