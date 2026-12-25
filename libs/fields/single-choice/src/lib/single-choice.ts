import { textIn } from '@marketplace/fields/shared';

export function readSingleChoice(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}
