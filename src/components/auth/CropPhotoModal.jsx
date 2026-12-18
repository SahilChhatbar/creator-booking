import { useEffect, useId, useRef, useState } from 'react';
import { ImageIcon, OutlineWarningIcon } from '../icons/AuthIcons';
import { Button, Modal, Slider } from '../ui';

const PREVIEW_DEFAULT_SIZE = 376;
const CROP_RING_RATIO = 280 / 376;
const OUTPUT_SIZE = 400;
const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const INITIAL_ZOOM = 1.25;

function clampOffset(offset, zoom, imgSize, boxSize) {
  if (!imgSize || !boxSize) return { x: 0, y: 0 };
  const baseScale = Math.max(boxSize / imgSize.w, boxSize / imgSize.h);
  const displayW = imgSize.w * baseScale * zoom;
  const displayH = imgSize.h * baseScale * zoom;
  const cropDiameter = boxSize * CROP_RING_RATIO;

  const maxX = Math.max(0, (displayW - cropDiameter) / 2);
  const maxY = Math.max(0, (displayH - cropDiameter) / 2);

  return {
    x: Math.min(maxX, Math.max(-maxX, offset.x)),
    y: Math.min(maxY, Math.max(-maxY, offset.y)),
  };
}

/**
 * Interactive circular photo cropper matching the Figma Crop Photo Card specification,
 * including the Upload Failed state ("Check your connection and try again.").
 */
export function CropPhotoModal({
  isOpen,
  imageSrc,
  initialFailed = false,
  onCancel,
  onSave,
  onRetry,
}) {
  const titleId = useId();
  const previewRef = useRef(null);
  const imgRef = useRef(null);
  const dragStateRef = useRef(null);

  const [zoom, setZoom] = useState(INITIAL_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [imgSize, setImgSize] = useState(null);
  const [boxSize, setBoxSize] = useState(PREVIEW_DEFAULT_SIZE);
  const [uploadFailed, setUploadFailed] = useState(initialFailed);
  const [failureSource, setFailureSource] = useState(
    initialFailed ? 'load' : null
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const node = previewRef.current;
    if (!node || uploadFailed) return undefined;

    const updateSize = () => {
      if (node.clientWidth > 0) {
        setBoxSize(node.clientWidth);
      }
    };
    updateSize();

    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, [isOpen, uploadFailed]);

  const baseScale = imgSize
    ? Math.max(boxSize / imgSize.w, boxSize / imgSize.h)
    : 1;
  const displayWidth = imgSize ? imgSize.w * baseScale * zoom : boxSize;
  const displayHeight = imgSize ? imgSize.h * baseScale * zoom : boxSize;

  const handleZoomChange = (nextZoom) => {
    const clampedZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
    setZoom(clampedZoom);
    setOffset((prev) => clampOffset(prev, clampedZoom, imgSize, boxSize));
  };

  const handlePointerDown = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    setOffset(
      clampOffset(
        { x: drag.originX + dx, y: drag.originY + dy },
        zoom,
        imgSize,
        boxSize
      )
    );
  };

  const handlePointerUp = (event) => {
    if (dragStateRef.current) {
      dragStateRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const handleSave = async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setFailureSource('save');
      setUploadFailed(true);
      return;
    }

    let outputDataUrl = imageSrc;
    const imageEl = imgRef.current;

    if (imageEl && imgSize) {
      const canvas = document.createElement('canvas');
      canvas.width = OUTPUT_SIZE;
      canvas.height = OUTPUT_SIZE;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const cropDiameter = boxSize * CROP_RING_RATIO;
        const outScale = OUTPUT_SIZE / cropDiameter;
        const drawW = displayWidth * outScale;
        const drawH = displayHeight * outScale;
        const drawX = OUTPUT_SIZE / 2 + offset.x * outScale - drawW / 2;
        const drawY = OUTPUT_SIZE / 2 + offset.y * outScale - drawH / 2;

        ctx.drawImage(imageEl, drawX, drawY, drawW, drawH);
        outputDataUrl = canvas.toDataURL('image/png');
      }
    }

    try {
      setIsSaving(true);
      await onSave?.(outputDataUrl);
    } catch {
      setFailureSource('save');
      setUploadFailed(true);
    } finally {
      setIsSaving(false);
    }
  };

  const handleTryAgain = () => {
    if (failureSource === 'save') {
      setUploadFailed(false);
      setFailureSource(null);
      handleSave();
      return;
    }

    setUploadFailed(false);
    setFailureSource(null);
    onRetry?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      size="sm"
      padding="none"
      backdrop="scrim"
      topOffset={160}
      ariaLabelledBy={titleId}
      className="rounded-[20px]! border-0! shadow-[0px_12px_40px_rgba(0,0,0,0.25)]"
    >
      <div className="w-full flex flex-col items-center p-6 sm:p-8 gap-5">
        <h2
          id={titleId}
          className="font-sans font-bold text-[22px] leading-6.75 text-[#353241] text-center m-0"
        >
          {uploadFailed ? 'Upload failed' : 'Crop your photo'}
        </h2>

        <p
          className={`w-full font-sans font-normal text-[13px] leading-4 text-[#5F5F69] text-center m-0 ${
            uploadFailed ? 'max-w-94' : 'max-w-86'
          }`}
        >
          {uploadFailed
            ? 'Check your connection and try again.'
            : 'For best results, use a PNG or JPG image at least 300 × 300px.'}
        </p>

        {uploadFailed ? (
          <div className="w-full max-w-94 aspect-square rounded-xl bg-[#F1F0EC] flex flex-col items-center justify-center gap-3.5">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-[#353241]">
              <OutlineWarningIcon className="w-7 h-7" />
            </div>
            <span className="font-sans font-medium text-[14px] leading-4.25 text-[#353241] text-center">
              Upload failed
            </span>
          </div>
        ) : (
          <>
            <div
              ref={previewRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full max-w-94 aspect-square rounded-xl overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing bg-[#18171D]"
            >
              {imageSrc && (
                <img
                  ref={imgRef}
                  src={imageSrc}
                  alt="Crop preview"
                  draggable={false}
                  onLoad={(event) => {
                    const w = event.currentTarget.naturalWidth;
                    const h = event.currentTarget.naturalHeight;
                    if (w && h) {
                      setImgSize({ w, h });
                    }
                  }}
                  onError={() => {
                    setFailureSource('load');
                    setUploadFailed(true);
                  }}
                  style={{
                    width: `${displayWidth}px`,
                    height: `${displayHeight}px`,
                    left: '50%',
                    top: '50%',
                    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                  }}
                  className="absolute max-w-none max-h-none pointer-events-none select-none"
                />
              )}

              {/* Circular crop ring with dimmed exterior overlay */}
              <div className="pointer-events-none absolute w-[74.47%] h-[74.47%] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_2000px_rgba(0,0,0,0.3)]" />
            </div>

            <Slider
              value={zoom}
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={0.01}
              onChange={handleZoomChange}
              ariaLabel="Zoom photo"
              thumbVariant="neutral"
              leftSlot={
                <button
                  type="button"
                  onClick={() => handleZoomChange(zoom - 0.15)}
                  aria-label="Zoom out"
                  className="inline-flex items-center justify-center p-0 bg-transparent border-0 text-[#353241] hover:opacity-75 cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>
              }
              rightSlot={
                <button
                  type="button"
                  onClick={() => handleZoomChange(zoom + 0.15)}
                  aria-label="Zoom in"
                  className="inline-flex items-center justify-center p-0 bg-transparent border-0 text-[#353241] hover:opacity-75 cursor-pointer"
                >
                  <ImageIcon className="w-5 h-5" />
                </button>
              }
            />
          </>
        )}

        <div className="w-full self-stretch flex flex-row items-center gap-3 h-12">
          <Button
            variant="ghost"
            size="md"
            onClick={onCancel}
            className="flex-1 h-11.25 py-3.5 px-0 font-sans font-medium text-[14px] leading-4.25 text-[#5F5F69] hover:bg-[#F5F5F7] hover:text-[#353241]"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            color="dark"
            size="lg"
            radius="md"
            disabled={isSaving}
            onClick={uploadFailed ? handleTryAgain : handleSave}
            className="flex-1 sm:flex-none sm:w-51.5 font-sans font-medium"
          >
            {uploadFailed ? 'Try Again' : 'Save Photo'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
