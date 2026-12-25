import { Schema } from 'effect';
import { SUBJECT_NAME } from '@marketplace/core/configuration/util';
import { KB, textUpTo } from '@marketplace/server/http';

export const subject = textUpTo(120).check(
  Schema.isPattern(new RegExp(SUBJECT_NAME)),
);

/** What a page can show and set for one document. */
export const SETTING_LIMIT = 16 * KB;
