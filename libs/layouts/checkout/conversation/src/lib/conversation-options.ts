import { defineOptions, text, yesNo } from '@marketplace/core/layout/util';

export const CONVERSATION_OPTIONS = defineOptions({
  // Never a person's name when nobody is there.
  name: text('Checkout assistant', 'Name of who is asking'),
  tilted: yesNo(true, 'Tilt the note with the order on large screens'),
});
