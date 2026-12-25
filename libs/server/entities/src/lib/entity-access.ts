import { Effect } from 'effect';
import { ListRequest, Side } from '@marketplace/core/api/util';
import {
  Body,
  Forbidden,
  NotSignedIn,
  noAccess,
} from '@marketplace/server/http';
import { Visitor, asSignedIn, can } from '@marketplace/server/session';
import { HistorySide, Item } from '@marketplace/server/open-market';
import { ENTITY_RULES, EntityRules } from './entity-rules';

/** Finds what something is about. */
export type Lookup = (
  kind: 'order' | 'listing' | 'seller',
  id: string,
) => Effect.Effect<Item | undefined>;

/** On which side of something a visitor stands. */
interface Sides {
  /** They made it, or it is addressed to them. */
  readonly isMaker: boolean;
  readonly isSeller: boolean;
  readonly canRead: boolean;
}

type Refused = Effect.Effect<void, NotSignedIn | Forbidden>;

/** What one visitor may do with one kind of thing. */
export interface EntityAccess {
  /** Before asking anybody for a list. */
  readonly checkRead: Refused;
  readonly checkCreate: Refused;
  readonly checkChange: (item: Item, changes: Body) => Refused;
  readonly canSee: (item: Item) => Effect.Effect<boolean>;
  /** Whether it belongs in a list that somebody only looks through. */
  readonly canFind: (
    item: Item,
    request?: ListRequest,
  ) => Effect.Effect<boolean>;
  /** Whether they bought this, or sell it. Staff only see their own this way. */
  readonly isOn: (side: Side, item: Item) => Effect.Effect<boolean>;
  /** Everybody sees a listing. What happened to it is between its people. */
  readonly canFollow: (item: Item) => Effect.Effect<boolean>;
  /** As who somebody acts here. Nobody, for staff who only look. */
  readonly sideOf: (item: Item) => Effect.Effect<HistorySide | undefined>;
  readonly show: (item: Item) => Effect.Effect<Item>;
  /** What this visitor doesn't get to know about it. */
  readonly hiddenFields: (item: Item) => Effect.Effect<readonly string[]>;
  /** What somebody changes, without what isn't theirs to say. */
  readonly clean: (changes: Body) => Body;
  /** Whoever makes something is who the session says, whatever was sent. */
  readonly sign: (draft: Body, listingSellerId?: string) => Body;
  readonly seesAll: boolean;
}

export function entityAccess(
  rules: EntityRules,
  visitor: Visitor,
  lookup: Lookup,
): EntityAccess {
  const { user, sellerId } = visitor;
  const { people = [], seller, privateFields = [], read, create } = rules;
  const hasOneOf = (permissions: readonly string[]) =>
    permissions.some((permission) => can(visitor, permission));

  const isStaff = hasOneOf(rules.staff);
  const seesAll =
    isStaff ||
    hasOneOf([...(rules.look ?? []), ...Object.keys(rules.partly ?? {})]);
  /** What this person may change of everybody's, without being in charge of it. */
  const partFields = Object.entries(rules.partly ?? {})
    .filter(([permission]) => can(visitor, permission))
    .flatMap(([, fields]) => fields);

  const find = (kind: 'order' | 'listing' | 'seller', id: unknown) =>
    typeof id === 'string' ? lookup(kind, id) : Effect.undefined;

  const isGiven = (item: Item) =>
    Boolean(rules.givenTo && user && item[rules.givenTo.field] === user.id);

  const sidesOf = Effect.fnUntraced(function* (item: Item) {
    if (!user) return NOBODY;
    const isMaker = people.some((field) => item[field] === user.id);
    const sells = (one: Item | undefined, field: string) =>
      Boolean(sellerId && one?.[field] === sellerId);
    const order = rules.throughOrder
      ? yield* find('order', item['orderId'])
      : undefined;
    const listing = rules.throughListing
      ? yield* find('listing', item['listingId'])
      : undefined;
    const isSeller =
      (seller ? sells(item, seller) : false) ||
      sells(order, 'sellerId') ||
      sells(listing, 'sellerId');
    const isBuyer = order?.['buyerId'] === user.id;
    const canRead = isMaker || isSeller || isBuyer || isGiven(item);
    return { isMaker, isSeller, canRead } satisfies Sides;
  });

  const isOwner = (item: Item) =>
    Effect.map(sidesOf(item), ({ isMaker, isSeller }) => isMaker || isSeller);

  const isHiddenWithSeller = Effect.fnUntraced(function* (item: Item) {
    if (!rules.hiddenWithSeller) return false;
    const found = yield* find('seller', item[seller ?? '']);
    // Nobody disappears because the system with the sellers doesn't answer.
    if (!found) return false;
    const { publicStatuses = [] } = ENTITY_RULES['seller'];
    return !publicStatuses.includes(String(found['status']));
  });

  const canSee = Effect.fnUntraced(function* (item: Item) {
    if (seesAll) return true;
    if (read === 'anyone') {
      const { publicStatuses, unlistedStatuses = [] } = rules;
      const isPublic =
        !publicStatuses ||
        [...publicStatuses, ...unlistedStatuses].includes(
          String(item['status']),
        );
      if (isPublic && !(yield* isHiddenWithSeller(item))) return true;
    } else if (read !== 'theirs') {
      return hasOneOf(read);
    }
    return (yield* sidesOf(item)).canRead;
  });

  const asksForPrivate = ({ filters = {}, sort = '' }: ListRequest) =>
    [...Object.keys(filters), sort.replace(/^-/, '')].some((name) =>
      privateFields.includes(name.split('.')[0]),
    );

  const hiddenFields = Effect.fnUntraced(function* (item: Item) {
    if (!privateFields.length || seesAll) return [];
    return (yield* isOwner(item)) ? [] : privateFields;
  });

  const withoutOthers = (draft: Body): Body => {
    const { staffFields = [], systemFields = [] } = rules;
    if (isStaff) return without(draft, ['id', ...systemFields]);
    const theirs = seller ? [...people, seller] : people;
    return without(
      draft,
      ['id', ...systemFields, ...staffFields, ...theirs].filter(
        (name) => !partFields.includes(name),
      ),
    );
  };

  /** Whether they work on it, for a shop where others may only look. */
  const worksOnIt = () => {
    const needs = rules.teamNeeds ?? (typeof create === 'string' ? [] : create);
    return !needs.length || hasOneOf(needs);
  };

  /** Whoever something was given to works on it, and can't turn it into something else. */
  const mayChangeGiven = (changes: Body) => {
    const { changes: own = {} } = rules.givenTo ?? {};
    const names = Object.keys(changes);
    return (
      names.length > 0 &&
      names.every((name) => {
        const values = own[name] ?? [];
        return values === 'any' || values.includes(String(changes[name]));
      })
    );
  };

  /** Nothing at all, as when something is removed, takes more than a part. */
  const mayChangePart = (changes: Body) => {
    const names = Object.keys(changes);
    return names.length > 0 && names.every((name) => partFields.includes(name));
  };

  const needsApproval = (status: string, changes: Body) => {
    const { approvals = {}, staffStatuses = [] } = rules;
    const next = String(changes['status']);
    return approvals[status]?.includes(next) || staffStatuses.includes(next);
  };

  return {
    seesAll,
    checkRead: Effect.gen(function* () {
      if (read === 'anyone') return;
      yield* asSignedIn(visitor);
      if (read !== 'theirs' && !hasOneOf(read) && !seesAll) {
        return yield* noAccess();
      }
    }),
    checkCreate: Effect.gen(function* () {
      if (create === 'anyone') return;
      yield* asSignedIn(visitor);
      if (create === 'signed-in') return;
      // Without a seller it would look as if the market itself had made it.
      if (!hasOneOf(create) || (seller && !sellerId && !isStaff)) {
        return yield* noAccess();
      }
    }),
    canSee,
    canFind: Effect.fnUntraced(function* (item, request = {}) {
      if (seesAll) return true;
      const { unlistedStatuses = [] } = rules;
      if (unlistedStatuses.includes(String(item['status']))) return false;
      // Whoever may filter by a budget finds it out by guessing.
      if (asksForPrivate(request) && !(yield* isOwner(item))) return false;
      return yield* canSee(item);
    }),
    isOn: (side, item) =>
      Effect.map(sidesOf(item), ({ isMaker, isSeller, canRead }) =>
        side === 'selling' ? isSeller : isMaker || (canRead && !isSeller),
      ),
    checkChange: Effect.fnUntraced(function* (item, changes) {
      yield* asSignedIn(visitor);
      if (isStaff) return;
      const { isMaker, isSeller } = yield* sidesOf(item);
      if (!isMaker && !isSeller) {
        const may = isGiven(item) ? mayChangeGiven : mayChangePart;
        return may(changes) ? undefined : yield* noAccess();
      }
      // Others in the team may only look at what the shop sells.
      if (!isMaker && !worksOnIt()) return yield* noAccess();
      const before = String(item['status']);
      if (needsApproval(before, changes)) {
        return yield* new Forbidden({
          message: 'Somebody from the market has to approve this',
        });
      }
      // Nobody gives themselves a role, or lets their own payment through.
      if (partFields.some((name) => name in changes)) return yield* noAccess();
      const { sellerFields, sellerStatuses = [], makerAnswers = {} } = rules;
      if (!sellerFields || (isMaker && isSeller)) return;
      const names = Object.keys(changes);
      const isAllowed = isSeller
        ? // Nothing at all means it is removed. What others say about a seller stays.
          names.length > 0 && names.every((name) => sellerFields.includes(name))
        : names.every(
            (name) => name === 'status' || !sellerFields.includes(name),
          );
      if (!isAllowed) return yield* noAccess();
      if (isSeller) return;
      const answers = makerAnswers[before] ?? [];
      const status = String(changes['status']);
      if (sellerStatuses.includes(status) && !answers.includes(status)) {
        return yield* new Forbidden({ message: 'That is up to the seller' });
      }
    }),
    clean: (changes) => {
      const own = withoutOthers(changes);
      return isStaff ? own : without(own, rules.fixedFields ?? []);
    },
    sign: (draft, listingSellerId) => {
      const { sellerFields = [], approvals } = rules;
      const [maker, other] = people;
      const isSeller = Array.isArray(create);
      const owner = isSeller ? sellerId : listingSellerId;
      // Nothing begins as if it had been approved, or paused after that.
      const skipsApproval =
        approvals &&
        !isStaff &&
        !['draft', ...Object.keys(approvals)].includes(String(draft['status']));
      return {
        // A new offer isn't accepted yet, and a new review has no answer.
        ...without(
          withoutOthers(draft),
          isSeller
            ? skipsApproval
              ? ['status']
              : []
            : ['status', ...sellerFields],
        ),
        // Such as the person a message goes to.
        ...(other && draft[other] ? { [other]: draft[other] } : {}),
        ...(maker && maker !== 'id' && user ? { [maker]: user.id } : {}),
        ...(seller && seller !== 'id' && owner ? { [seller]: owner } : {}),
      };
    },
    show: (item) =>
      Effect.map(hiddenFields(item), (hidden) => without(item, hidden) as Item),
    hiddenFields,
    canFollow: (item) =>
      seesAll
        ? Effect.succeed(true)
        : Effect.map(sidesOf(item), ({ canRead }) => canRead),
    sideOf: (item) =>
      Effect.map(sidesOf(item), ({ isMaker, isSeller, canRead }) => {
        if (isSeller) return 'seller';
        if (isMaker || canRead) return 'maker';
        return isStaff || partFields.length ? 'staff' : undefined;
      }),
  };
}

const NOBODY: Sides = { isMaker: false, isSeller: false, canRead: false };

function without(item: Body, fields: readonly string[]): Body {
  return Object.fromEntries(
    Object.entries(item).filter(([name]) => !fields.includes(name)),
  );
}
