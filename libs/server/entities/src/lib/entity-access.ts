import { ListRequest, Side } from '@marketplace/core/api/util';
import { Body, HttpError } from '@marketplace/server/http';
import { Visitor, can, requireSignedIn } from '@marketplace/server/session';
import { HistorySide, Item } from '@marketplace/server/open-market';
import { ENTITY_RULES, EntityRules } from './entity-rules';

/** Finds what something is about. */
export type Lookup = (
  kind: 'order' | 'listing' | 'seller',
  id: string,
) => Promise<Item | undefined>;

/** On which side of something a visitor stands. */
interface Sides {
  /** They made it, or it is addressed to them. */
  readonly isMaker: boolean;
  readonly isSeller: boolean;
  readonly canRead: boolean;
}

/** What one visitor may do with one kind of thing. */
export class EntityAccess {
  constructor(
    private readonly rules: EntityRules,
    private readonly visitor: Visitor,
    private readonly lookup: Lookup,
  ) {}

  /** Before asking anybody for a list. */
  checkRead(): void {
    const { read } = this.rules;
    if (read === 'anyone') return;
    requireSignedIn(this.visitor);
    if (read !== 'theirs' && !this.hasOneOf(read) && !this.seesAll) refuse();
  }

  checkCreate(): void {
    const { create, seller } = this.rules;
    if (create === 'anyone') return;
    requireSignedIn(this.visitor);
    if (create === 'signed-in') return;
    if (!this.hasOneOf(create)) refuse();
    // Without a seller it would look as if the market itself had made it.
    if (seller && !this.visitor.sellerId && !this.isStaff) refuse();
  }

  async canSee(item: Item): Promise<boolean> {
    const { read, publicStatuses, unlistedStatuses = [] } = this.rules;
    if (this.seesAll) return true;
    if (read === 'anyone') {
      const isPublic =
        !publicStatuses ||
        [...publicStatuses, ...unlistedStatuses].includes(
          String(item['status']),
        );
      return (
        (isPublic && !(await this.isHiddenWithSeller(item))) ||
        (await this.sidesOf(item)).canRead
      );
    }
    if (read === 'theirs') return (await this.sidesOf(item)).canRead;
    return this.hasOneOf(read);
  }

  /** Whether it belongs in a list that somebody only looks through. */
  async canFind(item: Item, request: ListRequest = {}): Promise<boolean> {
    if (this.seesAll) return true;
    const { unlistedStatuses = [] } = this.rules;
    if (unlistedStatuses.includes(String(item['status']))) return false;
    // Whoever may filter by a budget finds it out by guessing.
    if (this.asksForPrivate(request) && !(await this.isOwner(item))) {
      return false;
    }
    return this.canSee(item);
  }

  /** Whether they bought this, or sell it. Staff only see their own this way. */
  async isOn(side: Side, item: Item): Promise<boolean> {
    const { isMaker, isSeller, canRead } = await this.sidesOf(item);
    return side === 'selling' ? isSeller : isMaker || (canRead && !isSeller);
  }

  async checkChange(item: Item, changes: Body): Promise<void> {
    requireSignedIn(this.visitor);
    if (this.isStaff) return;
    const { isMaker, isSeller } = await this.sidesOf(item);
    if (!isMaker && !isSeller) {
      if (this.isGiven(item)) this.checkGiven(changes);
      else this.checkPartly(changes);
      return;
    }
    // Others in the team may only look at what the shop sells.
    if (!isMaker && !this.worksOnIt) refuse();
    this.checkApproval(String(item['status']), changes);
    // Nobody gives themselves a role, or lets their own payment through.
    if (this.partFields.some((name) => name in changes)) refuse();
    const { sellerFields, sellerStatuses = [], makerAnswers = {} } = this.rules;
    if (!sellerFields || (isMaker && isSeller)) return;
    const names = Object.keys(changes);
    // Nothing at all means it is removed. What others say about a seller stays.
    if (isSeller && !names.length) refuse();
    const isAllowed = names.every((name) =>
      isSeller
        ? sellerFields.includes(name)
        : name === 'status' || !sellerFields.includes(name),
    );
    if (!isAllowed) refuse();
    if (isSeller) return;
    const answers = makerAnswers[String(item['status'])] ?? [];
    const status = String(changes['status']);
    if (sellerStatuses.includes(status) && !answers.includes(status)) {
      throw new HttpError(403, 'That is up to the seller');
    }
  }

  /** What somebody changes, without what isn't theirs to say. */
  clean(changes: Body): Body {
    const { fixedFields = [] } = this.rules;
    const own = this.withoutOthers(changes);
    return this.isStaff ? own : without(own, fixedFields);
  }

  /** Whoever makes something is who the session says, whatever was sent. */
  sign(draft: Body, listingSellerId?: string): Body {
    const {
      people = [],
      seller,
      create,
      sellerFields = [],
      approvals,
    } = this.rules;
    const [maker, other] = people;
    const { user, sellerId } = this.visitor;
    const isSeller = Array.isArray(create);
    const owner = isSeller ? sellerId : listingSellerId;
    // Nothing begins as if it had been approved, or paused after that.
    const skipsApproval =
      approvals &&
      !this.isStaff &&
      !['draft', ...Object.keys(approvals)].includes(String(draft['status']));
    return {
      // A new offer isn't accepted yet, and a new review has no answer.
      ...without(
        this.withoutOthers(draft),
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
  }

  async show(item: Item): Promise<Item> {
    return without(item, await this.hiddenFields(item)) as Item;
  }

  /** What this visitor doesn't get to know about it. */
  async hiddenFields(item: Item): Promise<readonly string[]> {
    const { privateFields = [] } = this.rules;
    if (!privateFields.length || this.seesAll) return [];
    return (await this.isOwner(item)) ? [] : privateFields;
  }

  /** Everybody sees a listing. What happened to it is between its people. */
  async canFollow(item: Item): Promise<boolean> {
    return this.seesAll || (await this.sidesOf(item)).canRead;
  }

  /** As who somebody acts here. Nobody, for staff who only look. */
  async sideOf(item: Item): Promise<HistorySide | undefined> {
    const { isMaker, isSeller, canRead } = await this.sidesOf(item);
    if (isSeller) return 'seller';
    if (isMaker || canRead) return 'maker';
    return this.isStaff || this.partFields.length ? 'staff' : undefined;
  }

  private asksForPrivate({ filters = {}, sort = '' }: ListRequest): boolean {
    const { privateFields = [] } = this.rules;
    const asked = [...Object.keys(filters), sort.replace(/^-/, '')];
    return asked.some((name) => privateFields.includes(name.split('.')[0]));
  }

  private checkApproval(status: string, changes: Body): void {
    const { approvals = {}, staffStatuses = [] } = this.rules;
    const next = String(changes['status']);
    if (approvals[status]?.includes(next) || staffStatuses.includes(next)) {
      throw new HttpError(403, 'Somebody from the market has to approve this');
    }
  }

  private async isOwner(item: Item): Promise<boolean> {
    const { isMaker, isSeller } = await this.sidesOf(item);
    return isMaker || isSeller;
  }

  private withoutOthers(draft: Body): Body {
    const {
      staffFields = [],
      systemFields = [],
      people = [],
      seller,
    } = this.rules;
    if (this.isStaff) return without(draft, ['id', ...systemFields]);
    const theirs = seller ? [...people, seller] : people;
    const own = this.partFields;
    return without(
      draft,
      ['id', ...systemFields, ...staffFields, ...theirs].filter(
        (name) => !own.includes(name),
      ),
    );
  }

  /** Whoever something was given to works on it, and can't turn it into something else. */
  private checkGiven(changes: Body): void {
    const { changes: own = {} } = this.rules.givenTo ?? {};
    const names = Object.keys(changes);
    const isAllowed = names.every((name) => {
      const values = own[name] ?? [];
      return values === 'any' || values.includes(String(changes[name]));
    });
    if (!names.length || !isAllowed) refuse();
  }

  private isGiven(item: Item): boolean {
    const { givenTo } = this.rules;
    const { user } = this.visitor;
    return Boolean(givenTo && user && item[givenTo.field] === user.id);
  }

  /** Nothing at all, as when something is removed, takes more than a part. */
  private checkPartly(changes: Body): void {
    const names = Object.keys(changes);
    const own = this.partFields;
    if (!names.length || !names.every((name) => own.includes(name))) refuse();
  }

  private get worksOnIt(): boolean {
    const { create, teamNeeds } = this.rules;
    const needs = teamNeeds ?? (typeof create === 'string' ? [] : create);
    return !needs.length || this.hasOneOf(needs);
  }

  private get isStaff(): boolean {
    return this.hasOneOf(this.rules.staff);
  }

  get seesAll(): boolean {
    const { look = [], partly = {} } = this.rules;
    return this.isStaff || this.hasOneOf([...look, ...Object.keys(partly)]);
  }

  /** What this person may change of everybody's, without being in charge of it. */
  private get partFields(): readonly string[] {
    return Object.entries(this.rules.partly ?? {})
      .filter(([permission]) => can(this.visitor, permission))
      .flatMap(([, fields]) => fields);
  }

  private async sidesOf(item: Item): Promise<Sides> {
    const { people = [], seller, throughOrder, throughListing } = this.rules;
    const { user, sellerId } = this.visitor;
    if (!user) return { isMaker: false, isSeller: false, canRead: false };
    const isMaker = people.some((field) => item[field] === user.id);
    const sells = (one: Item | undefined, field: string) =>
      Boolean(sellerId && one?.[field] === sellerId);
    const order = throughOrder && (await this.find('order', item['orderId']));
    const listing =
      throughListing && (await this.find('listing', item['listingId']));
    const isSeller =
      (seller ? sells(item, seller) : false) ||
      (order ? sells(order, 'sellerId') : false) ||
      (listing ? sells(listing, 'sellerId') : false);
    const isBuyer = order ? order['buyerId'] === user.id : false;
    const canRead = isMaker || isSeller || isBuyer || this.isGiven(item);
    return { isMaker, isSeller, canRead };
  }

  private async isHiddenWithSeller(item: Item): Promise<boolean> {
    const { hiddenWithSeller, seller = '' } = this.rules;
    if (!hiddenWithSeller) return false;
    const found = await this.find('seller', item[seller]);
    // Nobody disappears because the system with the sellers doesn't answer.
    if (!found) return false;
    const { publicStatuses = [] } = ENTITY_RULES['seller'];
    return !publicStatuses.includes(String(found['status']));
  }

  private async find(kind: 'order' | 'listing' | 'seller', id: unknown) {
    return typeof id === 'string' ? this.lookup(kind, id) : undefined;
  }

  private hasOneOf(permissions: readonly string[]): boolean {
    return permissions.some((permission) => can(this.visitor, permission));
  }
}

function refuse(): never {
  throw new HttpError(403, "You don't have access to this");
}

function without(item: Body, fields: readonly string[]): Body {
  return Object.fromEntries(
    Object.entries(item).filter(([name]) => !fields.includes(name)),
  );
}
