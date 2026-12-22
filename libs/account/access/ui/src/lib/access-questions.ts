import { FieldSchema, FormSchema } from '@marketplace/core/forms/util';

export const MAILBOX: FieldSchema = {
  name: 'email',
  label: 'E-mail address',
  type: 'email',
  required: true,
  autocomplete: 'email',
};

/** For everything that starts with a code in somebody's mail. */
export const MAILBOX_QUESTION: FormSchema = { fields: [MAILBOX] };

/** Wherever somebody chooses one. The backend asks for the same length. */
export const NEW_PASSWORD: FieldSchema = {
  name: 'password',
  label: 'New password',
  type: 'password',
  required: true,
  min: 10,
  help: 'At least ten characters. A few words are easy to remember and hard to guess.',
  autocomplete: 'new-password',
};
