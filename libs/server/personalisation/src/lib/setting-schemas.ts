import { SUBJECT_NAME } from '@marketplace/core/configuration/util';

export const subjectParams = {
  type: 'object',
  properties: {
    subject: { type: 'string', maxLength: 120, pattern: SUBJECT_NAME },
  },
} as const;

/** What a page can show and set for one document. */
export const SETTING_LIMIT = 16 * 1024;
