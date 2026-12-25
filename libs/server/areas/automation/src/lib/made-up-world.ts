import { Effect, FiberSet } from 'effect';
import { TestClock } from 'effect/testing';
import type { NewNotification } from '@marketplace/core/notifications/util';
import type { Item } from '@marketplace/server/http';
import type {
  AutomationWorld,
  Change,
  Colleague,
  WorldError,
} from './automation-world';

/**
 * A small market in memory, for specs. Whatever changes in it is heard, like in
 * a real one: nobody waits for whoever hears it.
 */
export const makeMadeUpWorld = Effect.gen(function* () {
  yield* TestClock.setTime(Date.parse('2026-03-09T12:00:00Z'));
  return new MadeUpWorld(yield* FiberSet.make<void, WorldError>());
});

/** What people read when something isn't done. */
export const refusalOf = <E extends { readonly message: string }, R>(
  refused: Effect.Effect<unknown, E, R>,
) => Effect.map(Effect.flip(refused), ({ message }) => message);

export class MadeUpWorld implements AutomationWorld {
  readonly told: { readonly to: string; readonly message: NewNotification }[] =
    [];
  readonly people = new Map<string, Colleague>();
  /** Who hears about changes. */
  hear: (change: Change) => Effect.Effect<void, WorldError> = () => Effect.void;
  /** Asked before something is made or changed, to let it go wrong. */
  before: (kind: string) => Effect.Effect<void, WorldError> = () => Effect.void;
  private readonly things = new Map<string, Item[]>();

  constructor(private readonly hearing: FiberSet.FiberSet<void, WorldError>) {}

  readonly items: AutomationWorld['items'] = {
    all: (kind, { filters = {} } = {}) =>
      Effect.sync(() =>
        this.of(kind).filter((item) =>
          Object.entries(filters).every(
            ([name, value]) => item[name] === value,
          ),
        ),
      ),
    find: (kind, ids) =>
      Effect.sync(() =>
        ids.flatMap((id) => this.of(kind).find((item) => item.id === id) ?? []),
      ),
    create: (kind, draft) =>
      Effect.andThen(
        Effect.suspend(() => this.before(kind)),
        this.add(kind, draft),
      ),
    change: Effect.fnUntraced({ self: this }, function* (kind, id, changes) {
      yield* this.before(kind);
      const all = this.of(kind);
      const index = all.findIndex((item) => item.id === id);
      const before = all[index];
      const item = { ...before, ...changes, id };
      all[index] = item;
      yield* this.say({ kind, item, before });
      return item;
    }),
  };

  person = (id: string) => Effect.sync(() => this.people.get(id));
  tell = (to: string, message: NewNotification) =>
    Effect.sync(() => void this.told.push({ to, message }));

  /** Puts something there, as if somebody had made it. */
  add(kind: string, draft: object): Effect.Effect<Item> {
    return Effect.suspend(() => {
      const all = this.of(kind);
      const item = { id: `${kind}-${all.length + 1}`, ...draft };
      all.push(item);
      return Effect.as(this.say({ kind, item }), item);
    });
  }

  of(kind: string): Item[] {
    const all = this.things.get(kind) ?? [];
    this.things.set(kind, all);
    return all;
  }

  /** Until everybody who heard something is done with it, and with what came of that. */
  get calm(): Effect.Effect<void> {
    return FiberSet.awaitEmpty(this.hearing);
  }

  private say(change: Change): Effect.Effect<unknown> {
    return FiberSet.run(
      this.hearing,
      Effect.suspend(() => this.hear(change)),
    );
  }
}
