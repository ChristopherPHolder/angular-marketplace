/** Why a listing doesn't go live, and what its seller reads about it. */
export interface RejectionReason {
  readonly value: RejectionReasonName;
  readonly label: string;
  readonly words: string;
}

export type RejectionReasonName =
  | 'pictures'
  | 'description'
  | 'contact'
  | 'copied'
  | 'price'
  | 'category'
  | 'not-allowed';

export const REJECTION_REASONS: readonly RejectionReason[] = [
  {
    value: 'pictures',
    label: 'The pictures don’t show it well',
    words:
      'We couldn’t see well enough what you are selling. Please add clear pictures of your own, from several sides, and send it to us again.',
  },
  {
    value: 'description',
    label: 'Something important is missing',
    words:
      'People need to know more before they can decide. Please describe its condition and what is included, and send it to us again.',
  },
  {
    value: 'contact',
    label: 'It leads people away from here',
    words:
      'Please take out phone numbers, addresses and links. People can write to you here, and only what is paid here is protected.',
  },
  {
    value: 'copied',
    label: 'Copied from somebody else',
    words:
      'We found the same pictures or words in another listing. Please use your own, and send it to us again.',
  },
  {
    value: 'price',
    label: 'The price can’t be right',
    words:
      'The price looks like a mistake. Please check it, and send your listing to us again.',
  },
  {
    value: 'category',
    label: 'It is in the wrong category',
    words:
      'Nobody would look for it there. Please choose a category that fits, and send it to us again.',
  },
  {
    value: 'not-allowed',
    label: 'It may not be sold here',
    words:
      'This can’t be sold here. Our rules say what can. If you think we got it wrong, write to us.',
  },
];
