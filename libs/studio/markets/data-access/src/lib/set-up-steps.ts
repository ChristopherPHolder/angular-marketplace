import { Signal, computed, inject } from '@angular/core';
import { OpenPlace } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { SectionName, StudioDraft } from './studio-draft';

/** One decision on the way to a market that can open. */
export interface SetUpStep {
  readonly label: string;
  /** What is decided there. */
  readonly about: string;
  /** The page of the studio that decides it, within the market. Its other pages are below it. */
  readonly path: string;
  /** What it decides, to tell whether somebody did. */
  readonly sections: readonly SectionName[];
}

/** Where all of it is looked over, and the market is opened. */
export const SET_UP_PAGE = 'studio/markets/set-up';

/**
 * From what a market is called to what it says, in the order that makes the
 * next decision easier. Every step is a page the studio has anyway.
 */
export const SET_UP_STEPS: readonly SetUpStep[] = [
  {
    label: 'Name, language and money',
    about:
      'What it is called, the language it speaks first and the money it counts in.',
    path: 'studio/markets/market-settings',
    sections: ['name', 'language', 'currency', 'consent', 'loyalty'],
  },
  {
    label: 'How it feels',
    about:
      'A whole look at once: the frame, the most important pages and how they react.',
    path: 'studio/presets',
    sections: ['frame', 'frameOptions', 'interactions'],
  },
  {
    label: 'Colors and letters',
    about: 'Start from a finished theme, or make every color yours.',
    path: 'studio/themes',
    sections: ['theme'],
  },
  {
    label: 'What it sells',
    about: 'The kinds of things, and what sellers say about each.',
    path: 'studio/catalog',
    sections: ['catalog', 'things'],
  },
  {
    label: 'How it sells',
    about: 'Buying at once, offers, auctions or bookings, and what they cost.',
    path: 'studio/selling-rules',
    sections: ['selling'],
  },
  {
    label: 'What it can do',
    about: 'Switch on the parts it needs, and leave out the rest.',
    path: 'studio/modules',
    sections: ['modules', 'rules'],
  },
  {
    label: 'The menu',
    about: 'Where people find what.',
    path: 'studio/navigation',
    sections: ['navigation'],
  },
  {
    label: 'Its pages',
    about: 'What stands where on each page.',
    path: 'studio/layouts',
    sections: ['pages'],
  },
  {
    label: 'Its words',
    about: 'Every text the way this market says it.',
    path: 'studio/texts',
    sections: ['texts', 'translations'],
  },
];

/** Where somebody is on the way, and where it goes on. */
export interface SetUpPlace {
  /** Counted from one. */
  readonly number: number;
  readonly of: number;
  readonly label: string;
  readonly back?: SetUpStep;
  /** Missing at the last step: what follows is looking it over. */
  readonly next?: SetUpStep;
  readonly overview: string;
}

const isAt = (address: string, { path }: SetUpStep) =>
  address === path || address.startsWith(`${path}/`);

/**
 * @param address what is below the market, such as `studio/themes/style-guide`
 * @returns nothing where no step is
 */
export function findSetUpPlace(
  address: string,
  steps: readonly SetUpStep[] = SET_UP_STEPS,
): SetUpPlace | undefined {
  const index = steps.findIndex((step) => isAt(address, step));
  if (index < 0) return undefined;
  return {
    number: index + 1,
    of: steps.length,
    label: steps[index].label,
    back: steps[index - 1],
    next: steps[index + 1],
    overview: SET_UP_PAGE,
  };
}

/** The steps this person may open. Call it where `inject()` works. */
export function setUpSteps(): Signal<readonly SetUpStep[]> {
  const permissions = inject(Permissions);
  return computed(() =>
    SET_UP_STEPS.filter(({ path }) => {
      const [area, domain] = path.split('/');
      return permissions.can(`${area}.${domain}.view`);
    }),
  );
}

/**
 * Where the open page is on the way to a market that can open. Nothing once it
 * is open, or on a page that is no step. Call it where `inject()` works.
 */
export function setUpPlace(): Signal<SetUpPlace | undefined> {
  const draft = inject(StudioDraft);
  const place = inject(OpenPlace);
  const steps = setUpSteps();
  return computed(() =>
    draft.isOpen() ? undefined : findSetUpPlace(place.address(), steps()),
  );
}
