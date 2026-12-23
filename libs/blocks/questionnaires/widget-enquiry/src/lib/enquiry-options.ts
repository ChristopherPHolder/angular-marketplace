/** What a market can choose about this widget. */
export interface EnquiryOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const ENQUIRY_DEFAULTS: EnquiryOptions = {
  title: 'Get in touch',
  text: 'We answer within two working days.',
  submit: 'Send message',
  thanks: 'Your message is with us',
};

/** Fills the gaps. */
export function readEnquiryOptions(
  options: Partial<EnquiryOptions> = {},
): EnquiryOptions {
  return { ...ENQUIRY_DEFAULTS, ...options };
}
