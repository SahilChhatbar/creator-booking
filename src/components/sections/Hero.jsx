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
      <div className="w-full max-w-[1440px] px-6 py-[96px] flex flex-col items-center gap-[20px]">
        <p className="text-[12px] leading-[15px] tracking-[0.1em] font-normal text-[#8C8C8C] text-center uppercase">
          {eyebrow}
        </p>

        <h1 className="w-full max-w-[760px] text-[34px] leading-[42px] sm:text-[48px] sm:leading-[58px] font-bold text-[#333333] text-center m-0">
          {headline}
        </h1>

        <p className="w-full max-w-[560px] text-[16px] leading-[22px] sm:text-[18px] sm:leading-[22px] font-normal text-[#737373] text-center m-0">
          {description}
        </p>

        <div className="flex flex-row flex-wrap items-start justify-center gap-[12px]">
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
          className="w-full max-w-[1000px] h-[280px] sm:h-[380px] md:h-[460px]"
        />
      </div>
    </section>
  );
}
