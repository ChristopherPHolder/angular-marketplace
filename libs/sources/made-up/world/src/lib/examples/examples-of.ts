import type { Language } from '../languages';
import type { Examples } from './examples';
import { SHOE } from './shoe';
import { TICKET } from './ticket';
import { TRACTOR } from './tractor';

/** By language, and the listing type as a market calls it. */
const EXAMPLES: Readonly<
  Partial<Record<Language, Readonly<Record<string, Examples>>>>
> = {
  en: { shoe: SHOE, ticket: TICKET },
  es: { tractor: TRACTOR },
};

/** What people write about things of this type, as far as somebody thought of it. */
export const examplesOf = (language: Language, type: string): Examples =>
  EXAMPLES[language]?.[type] ?? {};
