import {
  defineOptions,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';
import { KIND_LABELS } from '@marketplace/records/kinds/data-access';
import { RECORD_OPTIONS } from '@marketplace/records/parts/util';

export const RECORD_COUNTDOWN = defineOptions({
  kind: oneOf(KIND_LABELS, 'What to wait for', 'task'),
  title: text('Coming up', 'Heading'),
  when: text('dueAt', 'Field with the moment'),
  linkLabel: text('Have a look', 'Text of the link'),
  ...RECORD_OPTIONS,
});
