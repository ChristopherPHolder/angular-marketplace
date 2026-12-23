import type { Language } from '../languages';
import type { Examples } from './examples';
import { FARM_IMPLEMENT } from './farm-implement';
import { FURNITURE } from './furniture';
import { GROCERY } from './grocery';
import { SHOE } from './shoe';
import { TICKET } from './ticket';
import { TRACTOR } from './tractor';
import { WATCH } from './watch';

/** By language, and the listing type as a market calls it. */
const EXAMPLES: Readonly<
  Partial<Record<Language, Readonly<Record<string, Examples>>>>
> = {
  en: {
    furniture: FURNITURE,
    grocery: GROCERY,
    shoe: SHOE,
    ticket: TICKET,
    watch: WATCH,
  },
  es: { 'farm-implement': FARM_IMPLEMENT, tractor: TRACTOR },
};

/** What people write about things of this type, as far as somebody thought of it. */
export const examplesOf = (language: Language, type: string): Examples =>
  EXAMPLES[language]?.[type] ?? {};
