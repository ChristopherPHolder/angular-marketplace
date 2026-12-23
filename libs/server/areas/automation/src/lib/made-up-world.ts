import type { NewNotification } from '@marketplace/core/notifications/util';
import type {
  AutomationWorld,
  Change,
  Colleague,
  Thing,
} from './automation-world';

/** A small market in memory, for specs. Whatever changes in it is heard, like in a real one. */
export class MadeUpWorld implements AutomationWorld {
  readonly told: { readonly to: string; readonly message: NewNotification }[] =
    [];
  readonly people = new Map<string, Colleague>();
  /** Who hears about changes. */
  hear: (change: Change) => Promise<void> = async () => undefined;
  /** Asked before something is made or changed, to let it go wrong. */
  before: (kind: string) => void = () => undefined;
  time = new Date('2026-03-09T12:00:00Z');
  private readonly things = new Map<string, Thing[]>();
  private readonly heard: Promise<void>[] = [];

  readonly now = () => this.time;

  readonly items: AutomationWorld['items'] = {
    all: async (kind, { filters = {} } = {}) =>
      this.of(kind).filter((item) =>
        Object.entries(filters).every(([name, value]) => item[name] === value),
      ),
    find: async (kind, ids) =>
      ids.flatMap((id) => this.of(kind).find((item) => item.id === id) ?? []),
    create: async (kind, draft) => {
      this.before(kind);
      return this.add(kind, draft);
    },
    change: async (kind, id, changes) => {
      this.before(kind);
      const all = this.of(kind);
      const index = all.findIndex((item) => item.id === id);
      const before = all[index];
      const item = { ...before, ...changes, id };
      all[index] = item;
      this.say({ kind, item, before });
      return item;
    },
  };

  person = async (id: string) => this.people.get(id);
  tell = async (to: string, message: NewNotification) => {
    this.told.push({ to, message });
  };

  /** Puts something there, as if somebody had made it. */
  add(kind: string, draft: object): Thing {
    const all = this.of(kind);
    const item = { id: `${kind}-${all.length + 1}`, ...draft };
    all.push(item);
    this.say({ kind, item });
    return item;
  }

  of(kind: string): Thing[] {
    const all = this.things.get(kind) ?? [];
    this.things.set(kind, all);
    return all;
  }

  /** Until everybody who heard something is done with it, and with what came of that. */
  async calm(): Promise<void> {
    while (this.heard.length) await this.heard.shift();
  }

  later(hours: number): void {
    this.time = new Date(this.time.getTime() + hours * 3_600_000);
  }

  private say(change: Change): void {
    this.heard.push(this.hear(change));
  }
}
