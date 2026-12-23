import { RecordFields, RecordWords } from '@marketplace/core/activity/util';
import { Texts } from '@marketplace/core/localization/util';
import { Money } from '@marketplace/toolkit/money';

const A_DAY = /^\d{4}-\d{2}-\d{2}(T|$)/;

/** Writes what a field was and is, the way the market writes such things. */
export function recordWords(fields: RecordFields, texts: Texts): RecordWords {
  return {
    labelOf: (field) => {
      const known = fields[field];
      return typeof known === 'object' ? known.label : known;
    },
    say: (field, value) => {
      const known = fields[field];
      if (typeof known === 'object') {
        const option = known.options.find((one) => one.value === value);
        return option?.label ?? String(value);
      }
      return write(value, texts);
    },
  };
}

function write(value: unknown, texts: Texts): string {
  if (isMoney(value)) return texts.money(value);
  if (typeof value === 'number') return texts.number(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'string' && A_DAY.test(value)) return texts.date(value);
  // Such as pictures: how many says more than their addresses.
  if (Array.isArray(value)) return texts.number(value.length);
  return typeof value === 'object' ? 'Something else' : String(value);
}

const isMoney = (value: unknown): value is Money =>
  typeof value === 'object' &&
  value !== null &&
  'amount' in value &&
  'currency' in value;
