import { Button, ImagePlaceholder } from '../ui';

/**
 * Lo-fi Hero section matching the Figma specification.
 */
export function Hero({
  eyebrow = 'PLACEHOLDER EYEBROW TEXT',
  headline = 'Lo-Fi Dummy Headline Goes Here',
  description = 'Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.',
  primaryCtaLabel = 'Get Started',
  secondaryCtaLabel = 'Learn More',
  imageLabel = 'IMAGE PLACEHOLDER',
  onPrimaryClick,
  onSecondaryClick,
}) {
  return (
    <section className="w-full flex-1 bg-[#FAFAFA] flex justify-center">
      <div className="w-full max-w-360 px-6 py-24 flex flex-col items-center gap-5">
        <p className="text-[12px] leading-3.75 tracking-widest font-normal text-[#8C8C8C] text-center uppercase">
          {eyebrow}
        </p>

        <h1 className="w-full max-w-190 text-[34px] leading-10.5 sm:text-[48px] sm:leading-14.5 font-bold text-[#333333] text-center m-0">
          {headline}
        </h1>

        <p className="w-full max-w-140 text-[16px] leading-5.5 sm:text-[18px] sm:leading-5.5 font-normal text-[#737373] text-center m-0">
          {description}
        </p>

        <div className="flex flex-row flex-wrap items-start justify-center gap-3">
          <Button
            variant="primary"
            color="neutral"
            size="md"
            onClick={onPrimaryClick}
          >
            {primaryCtaLabel}
          </Button>
          <Button
            variant="secondary"
            color="neutral"
            size="md"
            onClick={onSecondaryClick}
          >
            {secondaryCtaLabel}
          </Button>
        </div>

        <ImagePlaceholder
          label={imageLabel}
          className="w-full max-w-250 h-70 sm:h-95 md:h-115"
        />
      </div>
    </section>
  );
}
