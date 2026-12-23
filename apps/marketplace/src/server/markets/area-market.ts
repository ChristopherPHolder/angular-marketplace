import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { NewNotification } from '@marketplace/core/notifications/util';
import { AreaMarket } from '@marketplace/server/plugins';
import { Person, Visitor, toSessionUser } from '@marketplace/server/session';
import {
  ENTITY_RULES,
  EntityAccess,
  EntityChange,
  lookUp,
} from '@marketplace/server/entities';
import { Item, OpenMarket } from '@marketplace/server/open-market';

export type TellPerson = (
  personId: string,
  notification: NewNotification,
  market: OpenMarket,
) => Promise<void>;

export type SignOutPerson = (
  personId: string,
  sellerId: string,
  market: OpenMarket,
) => void;

/** What the areas get of a market. It writes the way a page does, so nobody misses it. */
export function createAreaMarket(
  market: OpenMarket,
  onChange: (change: EntityChange) => void,
  { tell, signOut }: { tell: TellPerson; signOut: SignOutPerson },
): AreaMarket {
  const { data, history, audit } = market;
  const sideOf = (kind: string, item: Item, visitor: Visitor) => {
    const rules = ENTITY_RULES[kind];
    return rules && new EntityAccess(rules, visitor, lookUp(data)).sideOf(item);
  };
  return {
    get configuration() {
      return market.configuration;
    },
    audit,
    people: {
      async find(personId) {
        const source = data.service<AuthenticationSource>('authentication');
        const person: Person | undefined = await source?.find?.(personId);
        return (
          person && { ...toSessionUser(person), sellerId: person.sellerId }
        );
      },
      tell: (personId, notification) => tell(personId, notification, market),
      get companies() {
        return data.service<AuthenticationSource>('authentication')?.companies;
      },
      signOut: (personId, sellerId) => signOut(personId, sellerId, market),
    },
    data: {
      all: (kind, request) => data.all(kind, request),
      find: (kind, ids) => data.find(kind, ids),
      findOne: (kind, id) => data.findOne(kind, id),
      service: (kind) => data.service(kind),
      async create(kind, draft, visitor) {
        const { language } = market.configuration;
        const category = await data.catalogNameOf(draft['categoryId']);
        const item = await data.create(kind, draft, { language, category });
        const side = await sideOf(kind, item, visitor);
        history.created({ kind, item, visitor, side });
        onChange({ market, kind, item, visitor });
        return item;
      },
      async change(kind, id, changes, visitor) {
        const before = await data.findOne(kind, id);
        const item = await data.change(kind, id, changes);
        const side = await sideOf(kind, before, visitor);
        history.changed({ kind, item, visitor, side }, before);
        onChange({ market, kind, item, before, visitor });
        return item;
      },
    },
  };
}
