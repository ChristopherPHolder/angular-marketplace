/** What the message provider sends for us. */
export interface OutgoingMessage {
  readonly channel: 'EMAIL' | 'SMS' | 'PUSH';
  /** Our name for a person. They keep the address and the phone number, so we never send one. */
  readonly recipient: { readonly external_id: string };
  /** Only for email. */
  readonly subject?: string;
  readonly body: string;
  /** For their statistics. */
  readonly tags: readonly string[];
}

export interface AcceptedMessage {
  readonly message_id: string;
  readonly state: 'QUEUED' | 'DUPLICATE';
}

/** A message in the stand-in's outbox. */
export interface SentMessage extends OutgoingMessage {
  readonly message_id: string;
  readonly queued_at: string;
}
