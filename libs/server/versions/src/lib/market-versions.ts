import { Clock, DateTime, Effect, SynchronizedRef } from 'effect';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Conflict, Invalid, NotFound } from '@marketplace/server/http';
import { Records } from '@marketplace/toolkit/storage';
import { Problem, problemsIn } from './problems';
import { Changes, SECTIONS, SectionName, isSame } from './sections';

export interface Version {
  readonly number: number;
  readonly publishedAt: string;
  /** Nobody, for what the market started with. */
  readonly by?: string;
  readonly note?: string;
  /** What changed since the one before. */
  readonly sections: readonly SectionName[];
}

export interface Draft {
  /** Goes up with every change, so two people don't undo each other's work unseen. */
  readonly revision: number;
  readonly changes: Changes;
  readonly changedAt?: string;
  readonly by?: string;
  readonly problems: readonly Problem[];
}

/** What becomes visible by itself, at a moment somebody chose. */
export interface Plan {
  readonly at: string;
  readonly note?: string;
  readonly by: string;
  readonly sections: readonly SectionName[];
}

/** Exactly what was planned: what somebody drafts after that isn't part of it. */
interface Planned {
  readonly plan: Plan;
  readonly changes: Changes;
}

/** The modules somebody chose, with everything they need. */
export type ExpandModules = (chosen: readonly string[]) => readonly string[];

interface Kept {
  readonly version: Version;
  readonly configuration: MarketConfiguration;
}

/** Everything somebody did in the studio. */
export interface SavedVersions {
  /** The latest first. There is always one. */
  readonly kept: readonly Kept[];
  readonly changes: Changes;
  readonly revision: number;
  readonly changedAt?: string;
  readonly by?: string;
  readonly planned?: Planned;
}

/** Enough to go back a long way, and not forever. */
const MOST = 50;

export interface MarketVersionsOptions {
  readonly expandModules: ExpandModules;
  /** Once somebody changed something, this wins over what the market starts with. */
  readonly saved?: Records<SavedVersions>;
}

/** Sections as somebody sent them. `null` gives one back to what is published. */
export type ChangedSections = Readonly<Partial<Record<SectionName, unknown>>>;

/** What a market shows, what it is about to show, and what it showed before. */
export interface MarketVersions {
  readonly published: Effect.Effect<MarketConfiguration>;
  /** The latest first. */
  readonly versions: Effect.Effect<readonly Version[]>;
  readonly draft: Effect.Effect<Draft>;
  /** What becomes visible by itself, if anything. */
  readonly plan: Effect.Effect<Plan | undefined>;
  readonly save: (
    revision: number,
    changes: ChangedSections,
    by: string,
  ) => Effect.Effect<Draft, Conflict>;
  readonly publish: (
    revision: number,
    note: string | undefined,
    by: string,
  ) => Effect.Effect<Version, Conflict | Invalid>;
  /** There is one at most: planning again replaces it. */
  readonly schedule: (
    revision: number,
    at: string,
    note: string | undefined,
    by: string,
  ) => Effect.Effect<Plan, Conflict | Invalid>;
  /** The changes stay in the draft. */
  readonly cancelPlan: Effect.Effect<void>;
  /** What people saw with this version. */
  readonly configurationOf: (
    number: number,
  ) => Effect.Effect<MarketConfiguration, NotFound>;
  /** Makes a draft of an earlier version. Nobody sees it before it is published. */
  readonly restore: (
    revision: number,
    number: number,
    by: string,
  ) => Effect.Effect<Draft, Conflict | NotFound>;
}

export const makeMarketVersions = Effect.fnUntraced(function* (
  start: MarketConfiguration,
  { expandModules, saved }: MarketVersionsOptions,
) {
  /** With everything its modules need. */
  const complete = (configuration: MarketConfiguration) => ({
    ...configuration,
    modules: expandModules(configuration.modules),
  });

  const withVersion = (
    state: SavedVersions,
    changes: Changes,
    about: Omit<Version, 'number'>,
  ): SavedVersions => {
    const [latest] = state.kept;
    const added = {
      version: { number: latest.version.number + 1, ...about },
      configuration: complete({ ...latest.configuration, ...changes }),
    };
    return { ...state, kept: [added, ...state.kept].slice(0, MOST) };
  };

  /** Asking is what makes a plan come true, so there is no timer to lose. */
  const withPlanned = (state: SavedVersions, now: number): SavedVersions => {
    const { planned, revision } = state;
    if (!planned || Date.parse(planned.plan.at) > now) return state;
    const { at, by, note, sections } = planned.plan;
    const next = withVersion(state, planned.changes, {
      publishedAt: at,
      by,
      note,
      sections,
    });
    return {
      ...next,
      // What was drafted since then stays, compared to what people see now.
      changes: differencesIn(next, next.changes),
      revision: revision + 1,
      planned: undefined,
    };
  };

  const now = yield* Clock.currentTimeMillis;
  const states = yield* SynchronizedRef.make<SavedVersions>(
    saved?.get('all') ?? {
      kept: [
        {
          version: { number: 1, publishedAt: momentOf(now), sections: [] },
          configuration: complete(start),
        },
      ],
      changes: {},
      revision: 1,
    },
  );

  /** One after the other. What changed is on disk before anybody hears about it. */
  const step = <A, E = never>(
    take: (
      state: SavedVersions,
      now: number,
    ) => Effect.Effect<readonly [A, SavedVersions], E>,
  ): Effect.Effect<A, E> =>
    SynchronizedRef.modifyEffect(
      states,
      Effect.fnUntraced(function* (before) {
        const now = yield* Clock.currentTimeMillis;
        const taken = yield* take(withPlanned(before, now), now);
        if (taken[1] !== before) saved?.set('all', taken[1]);
        return taken;
      }),
    );
  const look = <A>(at: (state: SavedVersions) => A) =>
    step((state) => Effect.succeed([at(state), state] as const));

  const find = Effect.fnUntraced(function* (number: number) {
    const kept = yield* look((state) =>
      state.kept.find(({ version }) => version.number === number),
    );
    if (!kept) {
      return yield* new NotFound({ message: "This version doesn't exist" });
    }
    return kept.configuration;
  });

  const save = Effect.fn('MarketVersions.save')(
    (revision: number, changes: ChangedSections, by: string) =>
      step(
        Effect.fnUntraced(function* (state, now) {
          yield* expect(state, revision);
          const next = touched(
            {
              ...state,
              changes: differencesIn(state, { ...state.changes, ...changes }),
            },
            by,
            now,
          );
          return [draftIn(next), next] as const;
        }),
      ),
  );

  return {
    published: look(publishedIn),
    versions: look(({ kept }) => kept.map(({ version }) => version)),
    draft: look(draftIn),
    plan: look(({ planned }) => planned?.plan),
    save,
    publish: Effect.fn('MarketVersions.publish')((revision, note, by) =>
      step(
        Effect.fnUntraced(function* (state, now) {
          const sections = yield* sectionsToPublish(state, revision);
          const publishedAt = momentOf(now);
          const about = { publishedAt, by, note, sections };
          const next = withVersion(state, state.changes, about);
          return [
            next.kept[0].version,
            touched({ ...next, changes: {} }, by, now),
          ] as const;
        }),
      ),
    ),
    schedule: Effect.fn('MarketVersions.schedule')((revision, at, note, by) =>
      step(
        Effect.fnUntraced(function* (state, now) {
          const sections = yield* sectionsToPublish(state, revision);
          if (!(Date.parse(at) > now)) {
            return yield* new Invalid({ message: 'This moment is over' });
          }
          const plan = {
            at: DateTime.formatIso(DateTime.makeUnsafe(at)),
            note,
            by,
            sections,
          };
          const planned = { plan, changes: state.changes };
          return [plan, { ...state, planned }] as const;
        }),
      ),
    ),
    cancelPlan: step((state) =>
      Effect.succeed([undefined, { ...state, planned: undefined }] as const),
    ),
    configurationOf: find,
    restore: Effect.fn('MarketVersions.restore')(
      function* (revision, number, by) {
        const configuration = yield* find(number);
        return yield* save(
          revision,
          Object.fromEntries(
            SECTIONS.map((name) => [name, configuration[name]]),
          ),
          by,
        );
      },
    ),
  } satisfies MarketVersions as MarketVersions;
});

const momentOf = (now: number) => new Date(now).toISOString();

const publishedIn = ({ kept }: SavedVersions) => kept[0].configuration;

function draftIn(state: SavedVersions): Draft {
  const { revision, changes, changedAt, by } = state;
  const problems = problemsIn({ ...publishedIn(state), ...changes });
  return { revision, changes, changedAt, by, problems };
}

/** Only what isn't published like that already. */
function differencesIn(
  state: SavedVersions,
  changes: ChangedSections,
): Changes {
  const published = publishedIn(state);
  return Object.fromEntries(
    Object.entries(changes).filter(
      ([name, value]) =>
        value !== null && !isSame(name, value, published[name as SectionName]),
    ),
  );
}

const touched = (
  state: SavedVersions,
  by: string,
  now: number,
): SavedVersions => ({
  ...state,
  revision: state.revision + 1,
  changedAt: momentOf(now),
  by,
});

const expect = (
  state: SavedVersions,
  revision: number,
): Effect.Effect<void, Conflict> =>
  revision === state.revision
    ? Effect.void
    : new Conflict({ message: 'Somebody changed this in the meantime' });

/** The sections that would change, when nothing speaks against it. */
const sectionsToPublish = Effect.fnUntraced(function* (
  state: SavedVersions,
  revision: number,
) {
  yield* expect(state, revision);
  const sections = SECTIONS.filter((name) => name in state.changes);
  if (!sections.length) {
    return yield* new Conflict({ message: 'Nothing has changed' });
  }
  const [problem] = draftIn(state).problems;
  if (problem) return yield* new Invalid({ message: problem.text });
  return sections;
});
