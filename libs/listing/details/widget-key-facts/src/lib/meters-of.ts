import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { convert } from '@marketplace/toolkit/units';

/** How long something is in meters, when the answer is a length. */
export function metersOf({
  attribute,
  value,
}: AttributeWithValue): number | undefined {
  const given = Object(value) as { value?: unknown; unit?: unknown };
  const number = Number(given.value ?? value);
  const unit = given.unit ?? attribute.unit;
  if (!(number > 0) || (unit !== 'ft' && unit !== 'm')) return undefined;
  return convert({ value: number, unit }, 'm').value;
}
