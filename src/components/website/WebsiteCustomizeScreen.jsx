import { useState } from 'react';
import galleryImg from '../../assets/gallery.png';
import linkImg from '../../assets/link.png';
import membershipImg from '../../assets/membership.png';
import { Button, ColorSwatch, SelectRow } from '../ui';
import { CreatorSitePreview } from './CreatorSitePreview';

const COLOR_OPTIONS = [
  { id: 'purple', label: 'Purple', hex: '#592EFF' },
  { id: 'charcoal', label: 'Charcoal', hex: '#000100' },
  { id: 'orange', label: 'Orange', hex: '#FF4D00' },
  { id: 'red', label: 'Red', hex: '#E9281F' },
];

const FONT_OPTIONS = [
  { id: 'Geist', label: 'Geist' },
  { id: 'Figtree', label: 'Figtree' },
  { id: 'DM Sans', label: 'DM Sans' },
  { id: 'Urbanist', label: 'Urbanist' },
];

const FEATURE_ITEMS = [
  {
    icon: galleryImg,
    text: 'Post exclusive content for your subscribers',
  },
  {
    icon: membershipImg,
    text: 'Sell memberships & one-off unlocks',
  },
  {
    icon: linkImg,
    text: 'Replace every other bio link with this one',
  },
];

/**
 * Screen 3g: Your Website (Preview + Customize).
 */
export function WebsiteCustomizeScreen({
  creator = {},
  onCompleteWebsite,
  onSkipToDashboard,
}) {
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].hex);
  const [selectedFont, setSelectedFont] = useState(FONT_OPTIONS[0].id);

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center px-4 sm:px-6 lg:px-[48px] py-[40px]">
      {/* Page Title */}
      <header className="w-full max-w-[1344px] flex flex-col items-center gap-[4px] mb-[42px]">
        <h1 className="font-sans font-bold text-[26px] sm:text-[30px] leading-[36px] text-center text-[#353241] m-0">
          Here&apos;s your website
        </h1>
        <p className="font-sans font-normal text-[15px] leading-[18px] text-center text-[#5F5F69] m-0">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      {/* Main 2-Column Content */}
      <div className="w-full max-w-[1335px] flex flex-col lg:flex-row items-start justify-center gap-[23px]">
        {/* Left Column: Browser Preview + Primary CTAs */}
        <div className="w-full lg:w-[800px] shrink-0 flex flex-col gap-[42px]">
          <CreatorSitePreview
            creator={creator}
            accentColor={selectedColor}
            fontFamily={selectedFont}
          />

          <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-start gap-[17px]">
            <button
              type="button"
              style={{ backgroundColor: selectedColor }}
              onClick={() =>
                onCompleteWebsite?.({
                  color: selectedColor,
                  font: selectedFont,
                  creator,
                })
              }
              className="w-full sm:w-auto sm:min-w-[278px] h-[64px] px-[24px] py-[8px] rounded-[8px] border-0 flex items-center justify-center font-sans font-medium text-[16px] leading-[19px] text-white whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90 active:opacity-85"
            >
              Complete Building the Website
            </button>

            <Button
              variant="secondary"
              color="subtle"
              size="lg"
              radius="md"
              onClick={onSkipToDashboard}
              className="w-full sm:w-[217px] h-[64px] font-sans font-normal text-[16px] leading-[19px] text-[#353241]"
            >
              Skip to Dashboard
            </Button>
          </div>
        </div>

        {/* Right Column: Customize Panel + Feature List */}
        <div className="w-full lg:w-[512px] lg:mt-[4px] shrink-0 flex flex-col gap-[13px]">
          {/* Customize Panel */}
          <section className="box-border w-full lg:min-h-[574px] p-[28px] bg-white border border-[#E2E0E6] shadow-[0px_4px_16px_rgba(0,0,0,0.06)] rounded-[16px] flex flex-col items-start gap-[24px]">
            <h2 className="font-sans font-bold text-[20px] leading-[24px] text-[#353241] m-0">
              Make it yours
            </h2>

            <p className="font-sans font-normal text-[13px] leading-[16px] text-[#5F5F69] m-0">
              Pick a look for your site. You can change this anytime.
            </p>

            <span className="font-sans font-medium text-[13px] leading-[16px] text-[#5F5F69]">
              Color
            </span>

            <div className="flex flex-row items-start gap-[16px]">
              {COLOR_OPTIONS.map((option) => (
                <ColorSwatch
                  key={option.id}
                  color={option.hex}
                  label={option.label}
                  selected={selectedColor === option.hex}
                  onClick={() => setSelectedColor(option.hex)}
                />
              ))}
            </div>

            <span className="font-sans font-medium text-[13px] leading-[16px] text-[#5F5F69]">
              Font
            </span>

            <div className="w-full self-stretch flex flex-col items-start gap-[10px]">
              {FONT_OPTIONS.map((font) => (
                <SelectRow
                  key={font.id}
                  label={font.label}
                  selected={selectedFont === font.id}
                  onClick={() => setSelectedFont(font.id)}
                  leading={
                    <span
                      style={{ fontFamily: `"${font.id}", sans-serif` }}
                      className="inline-block w-[22px] text-[18px] leading-[23px] font-normal text-[#353241]"
                    >
                      Aa
                    </span>
                  }
                />
              ))}
            </div>
          </section>

          {/* Feature Checklist Card */}
          <section className="box-border w-full lg:min-h-[172px] p-[28px] bg-white border border-[#E2E0E6] shadow-[0px_4px_16px_rgba(0,0,0,0.06)] rounded-[16px] flex flex-col justify-center items-start gap-[24px]">
            {FEATURE_ITEMS.map((item) => (
              <div
                key={item.text}
                className="w-full self-stretch flex flex-row items-center gap-[12px]"
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className="w-[19px] h-[19px] object-contain shrink-0"
                />
                <span className="font-sans font-normal text-[16px] leading-[19px] text-[#5F5F69]">
                  {item.text}
                </span>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
