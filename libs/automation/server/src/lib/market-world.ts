import type { AreaMarket } from '@marketplace/server/plugins';
import type { Visitor } from '@marketplace/server/session';
import type { AutomationWorld, Colleague } from './automation-world';

/** The real market, as far as a runner needs it. */
export function worldOf({ data, people }: AreaMarket): AutomationWorld {
  return {
    items: {
      all: (kind, request) => data.all(kind, request),
      find: (kind, ids) => data.find(kind, ids),
      create: (kind, draft, by) =>
        data.create(kind, { ...draft }, visitorFor(by)),
      change: (kind, id, changes, by) =>
        data.change(kind, id, { ...changes }, visitorFor(by)),
    },
    person: (id) => people.find(id),
    tell: (personId, message) => people.tell(personId, message),
    now: () => new Date(),
  };
}

const visitorFor = (by: Colleague | undefined): Visitor =>
  by
    ? {
        user: { id: by.id, name: by.name, permissions: by.permissions ?? [] },
        sellerId: by.sellerId,
      }
    : {};
