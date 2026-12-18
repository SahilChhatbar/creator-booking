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
  { id: 'Geist', label: 'Geist', leadingClass: 'leading-5.75', rowClass: 'h-11.5' },
  { id: 'Figtree', label: 'Figtree', leadingClass: 'leading-5.5', rowClass: 'h-11' },
  { id: 'DM Sans', label: 'DM Sans', leadingClass: 'leading-5.75', rowClass: 'h-11.25' },
  { id: 'Urbanist', label: 'Urbanist', leadingClass: 'leading-5.5', rowClass: 'h-11' },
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
    <div className="w-full min-h-screen bg-white flex flex-col items-center px-4 sm:px-6 lg:px-12 py-10">
      {/* Page Title */}
      <header className="w-full max-w-336 flex flex-col items-center gap-1 mb-10.5">
        <h1 className="font-sans font-bold text-[26px] sm:text-[30px] leading-9 text-center text-[#353241] m-0">
          Here&apos;s your website
        </h1>
        <p className="font-sans font-normal text-[15px] leading-4.5 text-center text-[#5F5F69] m-0">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      {/* Main 2-Column Content */}
      <div className="w-full max-w-336 flex flex-col xl:flex-row items-start justify-start gap-5.75">
        {/* Left Column: Browser Preview + Primary CTAs */}
        <div className="w-full xl:max-[1439px]:flex-1 min-w-0 min-[1440px]:w-200 flex flex-col gap-10.5">
          <CreatorSitePreview
            creator={creator}
            accentColor={selectedColor}
            fontFamily={selectedFont}
          />

          <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-start gap-4.25">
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
              className="w-full sm:w-69.5 h-16 px-4 sm:px-5 py-2 rounded-lg border-0 flex items-center justify-center font-sans font-medium text-[16px] leading-4.75 text-white sm:whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90 active:opacity-85"
            >
              Complete Building the Website
            </button>

            <Button
              variant="secondary"
              color="subtle"
              size="lg"
              radius="md"
              onClick={onSkipToDashboard}
              className="w-full sm:w-54.25 h-16 font-sans font-normal text-[16px] leading-4.75 text-[#353241]"
            >
              Skip to Dashboard
            </Button>
          </div>
        </div>

        {/* Right Column: Customize Panel + Feature List */}
        <div className="w-full xl:max-[1439px]:w-100 min-[1440px]:w-lg xl:mt-1 shrink-0 flex flex-col gap-3.25">
          {/* Customize Panel */}
          <section className="box-border w-full xl:min-h-143.5 p-7 bg-white border border-[#E2E0E6] shadow-[0px_4px_16px_rgba(0,0,0,0.06)] rounded-2xl flex flex-col items-start gap-6">
            <h2 className="font-sans font-bold text-[20px] leading-6 text-[#353241] m-0">
              Make it yours
            </h2>

            <p className="font-sans font-normal text-[13px] leading-4 text-[#5F5F69] m-0">
              Pick a look for your site. You can change this anytime.
            </p>

            <span className="font-sans font-medium text-[13px] leading-4 text-[#5F5F69]">
              Color
            </span>

            <div className="flex flex-row items-start gap-4">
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

            <span className="font-sans font-medium text-[13px] leading-4 text-[#5F5F69]">
              Font
            </span>

            <div className="w-full self-stretch flex flex-col items-start gap-2.5">
              {FONT_OPTIONS.map((font) => (
                <SelectRow
                  key={font.id}
                  label={font.label}
                  selected={selectedFont === font.id}
                  onClick={() => setSelectedFont(font.id)}
                  className={font.rowClass}
                  leading={
                    <span
                      style={{ fontFamily: `"${font.id}", sans-serif` }}
                      className={`inline-block w-5.5 text-[18px] ${font.leadingClass} font-normal text-[#353241]`}
                    >
                      Aa
                    </span>
                  }
                />
              ))}
            </div>
          </section>

          {/* Feature Checklist Card */}
          <section className="box-border w-full xl:min-h-43 p-7 bg-white border border-[#E2E0E6] shadow-[0px_4px_16px_rgba(0,0,0,0.06)] rounded-2xl flex flex-col justify-center items-start gap-6">
            {FEATURE_ITEMS.map((item) => (
              <div
                key={item.text}
                className="w-full self-stretch flex flex-row items-center gap-3"
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className="w-4.75 h-4.75 object-contain shrink-0"
                />
                <span className="font-sans font-normal text-[16px] leading-4.75 text-[#5F5F69]">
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
