/** A company somebody may act for. */
export interface Company {
  readonly id: string;
  readonly name: string;
  /** What they do there, in the words of that company. */
  readonly role: string;
  readonly isCurrent: boolean;
}

/** What somebody says who starts selling right away. */
export interface NewShop {
  readonly name: string;
  readonly kind: 'private' | 'professional';
  readonly city?: string;
  readonly contactPhone?: string;
  /** Whether that phone takes chats, such as WhatsApp. */
  readonly contactByChat?: boolean;
}
