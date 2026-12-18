import { Modal } from '../ui';

/**
 * C41 — Unsaved changes confirmation modal shown when leaving Availability with unsaved edits.
 */
export function UnsavedChangesModal({
  isOpen = false,
  title = 'Save changes to availability?',
  description = 'You changed your weekly hours. If you leave now, these changes won’t be saved.',
  primaryLabel = 'Save and leave',
  cancelLabel = 'Keep editing',
  isSaving = false,
  onKeepEditing,
  onDiscard,
  onSaveAndLeave,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={isSaving ? undefined : onKeepEditing}
      size="sm"
      padding="none"
      radius="md"
      backdrop="scrimDark"
      closeOnBackdrop={!isSaving}
      closeOnEscape={!isSaving}
      ariaLabel={title}
      className="!rounded-[18px] !border-0 p-6 shadow-[0px_8px_24px_rgba(0,0,0,0.2)]"
    >
      <div className="flex flex-col gap-3.5">
        <h2 className="font-sans text-[18px] leading-[23px] font-semibold text-[#18171D]">
          {title}
        </h2>

        <p className="font-sans text-[14px] leading-[21px] text-[#5F5F69]">
          {description}
        </p>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={isSaving}
            onClick={onDiscard}
            className="inline-flex h-[42px] flex-1 items-center justify-center rounded-[10px] border border-[#E2E0E6] bg-white px-[18px] font-sans text-[14px] leading-[18px] font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8] disabled:opacity-60"
          >
            Discard
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={onSaveAndLeave}
            className="inline-flex h-[40px] flex-1 items-center justify-center rounded-[10px] bg-[#18171D] px-[18px] font-sans text-[14px] leading-[18px] font-semibold text-white transition-colors hover:bg-[#2E2D36] disabled:cursor-wait disabled:bg-[#353241]"
          >
            {isSaving ? 'Saving…' : primaryLabel}
          </button>
        </div>

        <button
          type="button"
          disabled={isSaving}
          onClick={onKeepEditing}
          className="w-full py-0.5 text-center font-sans text-[13px] leading-[17px] font-semibold text-[#353241] transition-colors hover:text-[#18171D] disabled:opacity-60"
        >
          {cancelLabel}
        </button>
      </div>
    </Modal>
  );
}
