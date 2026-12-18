import { useState } from 'react';
import { DashboardSidebar } from './DashboardSidebar';

/**
 * Responsive dashboard shell combining the 266px sidebar with a scrollable main content canvas.
 */
export function DashboardLayout({
  onSelectItem,
  onOpenWebsitePreview,
  creator,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-white flex flex-col lg:flex-row">
      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-[#F5F6F9] border-b border-[#E2E0E6]">
        <div className="flex items-center gap-2">
          <span className="w-5.5 h-5.5 rounded-md bg-[#18171D]" />
          <span className="font-geist font-semibold text-[15px] text-[#353241]">
            Creators.app
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E0E6] font-geist text-[13px] font-medium text-[#353241] cursor-pointer"
        >
          {mobileMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Desktop sticky sidebar */}
      <div className="hidden lg:block lg:sticky lg:top-0 lg:h-screen lg:max-h-256 lg:overflow-y-auto shrink-0">
        <DashboardSidebar
          onSelectItem={onSelectItem}
          onOpenWebsitePreview={onOpenWebsitePreview}
          creator={creator}
        />
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/30 flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="h-full overflow-y-auto bg-[#F5F6F9]"
            onClick={(event) => event.stopPropagation()}
          >
            <DashboardSidebar
              onSelectItem={(id, event) => {
                onSelectItem?.(id, event);
                setMobileMenuOpen(false);
              }}
              onOpenWebsitePreview={(event) => {
                setMobileMenuOpen(false);
                onOpenWebsitePreview?.(event);
              }}
              creator={creator}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0 bg-white">{children}</main>
    </div>
  );
}
