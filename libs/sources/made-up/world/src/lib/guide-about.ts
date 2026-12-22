import type { Goods } from './goods';
import { GUIDE_WORDS, GuideWords } from './guide-words';
import type { Language } from './languages';
import { CITIES } from './made-up-names';
import { severalOf } from './plurals';

/** What editors of a market write about what is sold there. */
export interface MadeUpGuide {
  readonly title: string;
  readonly kind: 'article' | 'checklist' | 'video' | 'event';
  readonly topic: string;
  readonly summary: string;
  readonly sections: readonly {
    readonly heading: string;
    readonly text: string;
  }[];
  /** Only events have one. */
  readonly place?: string;
}

interface About {
  readonly goods: Goods;
  /** What the market calls this kind of listing. */
  readonly label: string;
  readonly language: Language;
}

const OWN_EVENTS: Partial<Record<Goods['motif'], keyof GuideWords['events']>> =
  { ticket: 'music', frame: 'art' };

/** The same number is always the same guide. Every fourth one is an event. */
export function guideAbout(
  { goods, label, language }: About,
  number: number,
): MadeUpGuide {
  const words = GUIDE_WORDS[language];
  const what = severalOf(goods, label, language);
  const round = Math.floor(number / 4);
  if (number % 4 === 3) {
    const names = words.events[eventsFor(goods)];
    const fill = filler({ what, city: CITIES[round % CITIES.length].name });
    return {
      title: fill(names[round % names.length]),
      kind: 'event',
      topic: words.eventTopic,
      summary: words.eventSummary,
      sections: named(words.eventSections),
      place: fill(words.venue),
    };
  }
  const { articles, visit } = words;
  const index = round * 3 + (number % 4);
  const [idea, kind, topic] = articles[index % articles.length];
  const again = Math.floor(index / articles.length);
  const title = filler({ what })(idea);
  return {
    title:
      again === 0
        ? title
        : filler({ title, city: CITIES[again % CITIES.length].name })(visit),
    kind,
    topic,
    summary: words.summary,
    sections: named(words.sections),
  };
}

function eventsFor({ motif, nature }: Goods): keyof GuideWords['events'] {
  if (motif === 'book' && nature === 'service') return 'learning';
  return OWN_EVENTS[motif] ?? nature;
}

const named = (sections: GuideWords['sections']) =>
  sections.map(([heading, text]) => ({ heading, text }));

/** Puts words where their names are, and starts with a capital. */
const filler =
  (values: Readonly<Record<string, string>>) =>
  (text: string): string => {
    const filled = text.replace(
      /\{(\w+)\}/g,
      (all, name) => values[name] ?? all,
    );
    return filled.charAt(0).toUpperCase() + filled.slice(1);
  };
