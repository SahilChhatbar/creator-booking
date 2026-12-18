import { useState } from 'react';
import crossIcon from '../../assets/cross.png';
import walletIcon from '../../assets/wallet.png';
import { Checkbox, Modal } from '../ui';
import { extractStartTimeWithMeridiem } from './timeSlotUtils';

const DECLINE_REASONS = [
  'I’m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
];

function formatDeclineSubtitle(request) {
  const startTime = extractStartTimeWithMeridiem(request.timeRange);
  const datePart = request.when ? request.when.split('·')[0].trim() : '';
  const whenSummary = datePart && startTime ? `${datePart} · ${startTime}` : request.when;
  return `${whenSummary} · ${request.callType} · ${request.duration} · ${request.price}`;
}

function DeclineRequestForm({ request, onClose, onConfirmDecline }) {
  const [reason, setReason] = useState(DECLINE_REASONS[0]);
  const [message, setMessage] = useState('');
  const [sendBookingLink, setSendBookingLink] = useState(true);

  const firstName = request.name.split(' ')[0];
  const pronoun = request.possessivePronoun || 'their';

  return (
    <div className="flex flex-col gap-4.5">
      {/* Head */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="font-sans text-[19px] leading-6.25 font-semibold text-[#18171D]">
            Decline {firstName}&rsquo;s request?
          </h2>
          <p className="mt-0.75 truncate font-sans text-[13px] leading-4.25 text-[#5F5F69]">
            {formatDeclineSubtitle(request)}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#5F5F69] transition-colors hover:bg-[#F5F6F9]"
        >
          <img src={crossIcon} alt="" aria-hidden="true" className="h-2.75 w-2.75 object-contain" />
        </button>
      </div>

      {/* Reason */}
      <div className="flex flex-col gap-2">
        <span className="font-sans text-[13px] leading-4.25 font-semibold text-[#353241]">
          Reason
        </span>
        <div className="flex flex-wrap gap-2">
          {DECLINE_REASONS.map((option) => {
            const isSelected = reason === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setReason(option)}
                className={`inline-flex h-8.25 items-center justify-center rounded-full px-3 font-sans text-[13px] leading-4.25 font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#18171D] text-white'
                    : 'border border-[#E2E0E6] bg-white text-[#353241] hover:bg-[#FAFAF8]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Message field */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          <label
            htmlFor="decline-message"
            className="font-sans text-[13px] leading-4.25 font-semibold text-[#353241]"
          >
            Message for {firstName}
          </label>
          <span className="font-sans text-[13px] leading-4.25 text-[#8A8A96]">
            (optional)
          </span>
        </div>
        <p className="font-sans text-[12px] leading-4.25 text-[#5F5F69]">
          {firstName} will see this. A short note on why helps.
        </p>

        <div className="mt-0.5 box-border flex h-22.75 w-full flex-col justify-between rounded-[10px] border-[1.5px] border-[#18171D] bg-white px-3.5 pt-3 pb-2.5 focus-within:ring-2 focus-within:ring-[#18171D]/15">
          <textarea
            id="decline-message"
            rows={2}
            maxLength={300}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`}
            className="w-full resize-none border-0 bg-transparent p-0 font-sans text-[14px] leading-5.25 text-[#18171D] placeholder:text-[#A09FA8] focus:outline-none"
          />
          <div className="flex justify-end">
            <span className="font-sans text-[11px] leading-3.5 text-[#8A8A96]">
              {message.length} / 300
            </span>
          </div>
        </div>
      </div>

      {/* Send booking link */}
      <div
        onClick={() => setSendBookingLink((prev) => !prev)}
        className="flex cursor-pointer items-start gap-2.5"
      >
        <div
          className="pt-0.5"
          onClick={(event) => event.stopPropagation()}
        >
          <Checkbox
            checked={sendBookingLink}
            onChange={setSendBookingLink}
            size="md"
            ariaLabel={`Send my booking link so ${firstName} can pick another time`}
          />
        </div>
        <div className="min-w-0 flex-1 select-none">
          <p className="font-sans text-[14px] leading-4.5 font-medium text-[#18171D]">
            Send my booking link so {firstName} can pick another time
          </p>
          <p className="mt-0.5 font-sans text-[12px] leading-4 text-[#5F5F69]">
            They&rsquo;ll see your open times for the next 30 days.
          </p>
        </div>
      </div>

      {/* What happens */}
      <div className="flex items-center gap-2 rounded-[10px] bg-[#F5F6F9] px-3 py-2.5">
        <img
          src={walletIcon}
          alt=""
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 object-contain"
        />
        <p className="font-sans text-[12px] leading-4.25 text-[#353241]">
          {firstName} gets {pronoun} {request.price} back automatically. The slot opens up for others.
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10.5 items-center justify-center rounded-[10px] border border-[#E2E0E6] bg-white px-4.5 font-sans text-[14px] leading-4.5 font-semibold text-[#18171D] transition-colors hover:bg-[#FAFAF8]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() =>
            onConfirmDecline(request, {
              reason,
              message: message.trim(),
              sendBookingLink,
            })
          }
          className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#D94848] px-4.5 font-sans text-[14px] leading-4.5 font-semibold text-white transition-colors hover:bg-[#C33B3B]"
        >
          Decline request
        </button>
      </div>
    </div>
  );
}

/**
 * C36 — Decline fan request modal with reason chips, optional note, booking link toggle, and automatic refund notice.
 */
export function DeclineRequestModal({ request, onClose, onConfirmDecline }) {
  return (
    <Modal
      isOpen={Boolean(request)}
      onClose={onClose}
      size="lg"
      padding="none"
      radius="md"
      backdrop="scrimDark"
      ariaLabel={request ? `Decline ${request.name}'s request` : 'Decline request'}
      className="h-135.5! rounded-[18px]! border-0! p-7 shadow-[0px_8px_24px_rgba(0,0,0,0.2)]"
    >
      {request && (
        <DeclineRequestForm
          key={request.id}
          request={request}
          onClose={onClose}
          onConfirmDecline={onConfirmDecline}
        />
      )}
    </Modal>
  );
}
