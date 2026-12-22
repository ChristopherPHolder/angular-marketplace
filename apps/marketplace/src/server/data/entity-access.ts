import { HttpError } from '../http/http-error';
import { Body } from '../http/read';
import { Visitor, can, requireSignedIn } from '../session/visitor';
import { EntityRules } from './entity-rules';

export interface Item extends Body {
  readonly id: string;
}

/** What one visitor may do with one kind of thing. */
export class EntityAccess {
  constructor(
    private readonly rules: EntityRules,
    private readonly visitor: Visitor,
    /** Whether the order something is about belongs to this visitor. */
    private readonly ownsOrder: (orderId: string) => Promise<boolean>,
  ) {}

  get isStaff(): boolean {
    return this.hasOneOf(this.rules.staff);
  }

  /** Everybody sees the same, so nothing has to be looked at one by one. */
  get seesOnlyPublic(): boolean {
    return this.rules.read === 'anyone' && !this.visitor.user;
  }

  /** Before asking anybody for a list. */
  checkRead(): void {
    const { read } = this.rules;
    if (read === 'anyone') return;
    requireSignedIn(this.visitor);
    if (read !== 'theirs' && !this.hasOneOf(read)) refuse();
  }

  checkCreate(): void {
    const { create } = this.rules;
    if (create === 'anyone') return;
    requireSignedIn(this.visitor);
    if (create !== 'signed-in' && !this.hasOneOf(create)) refuse();
  }

  async canSee(item: Item): Promise<boolean> {
    const { read, publicStatuses } = this.rules;
    if (this.isStaff) return true;
    if (read === 'anyone') {
      const isPublic =
        !publicStatuses || publicStatuses.includes(String(item['status']));
      return isPublic || this.owns(item);
    }
    return read === 'theirs' ? this.owns(item) : this.hasOneOf(read);
  }

  async checkChange(item: Item, changes: Body): Promise<void> {
    requireSignedIn(this.visitor);
    if (this.isStaff) return;
    if (!(await this.owns(item))) refuse();
    const answers = this.rules.sellerStatuses ?? [];
    if (answers.includes(String(changes['status'])) && !this.isSellerOf(item)) {
      throw new HttpError(403, 'That is up to the seller');
    }
  }

  /** What somebody sends, without what isn't theirs to say. */
  clean(draft: Body): Body {
    const { staffFields = [], people = [], seller } = this.rules;
    const refused = this.isStaff
      ? ['id']
      : ['id', ...staffFields, ...people, ...(seller ? [seller] : [])];
    return without(draft, refused);
  }

  /** Whoever makes something is who the session says, whatever was sent. */
  sign(draft: Body, listingSellerId?: string): Body {
    const { people = [], seller, create } = this.rules;
    const [maker, other] = people;
    const { user, sellerId } = this.visitor;
    const isSeller = Array.isArray(create);
    const owner = isSeller ? sellerId : listingSellerId;
    return {
      ...this.clean(draft),
      // Such as the person a message goes to.
      ...(other && draft[other] ? { [other]: draft[other] } : {}),
      ...(maker && maker !== 'id' && user ? { [maker]: user.id } : {}),
      ...(seller && seller !== 'id' && owner ? { [seller]: owner } : {}),
    };
  }

  async show(item: Item): Promise<Item> {
    const { privateFields } = this.rules;
    if (!privateFields || this.isStaff || (await this.owns(item))) return item;
    return without(item, privateFields) as Item;
  }

  private async owns(item: Item): Promise<boolean> {
    const { people = [], throughOrder } = this.rules;
    const { user } = this.visitor;
    if (!user) return false;
    if (people.some((field) => item[field] === user.id)) return true;
    if (this.isSellerOf(item)) return true;
    const orderId = item['orderId'];
    return throughOrder && typeof orderId === 'string'
      ? this.ownsOrder(orderId)
      : false;
  }

  private isSellerOf(item: Item): boolean {
    const { seller } = this.rules;
    const { sellerId } = this.visitor;
    return Boolean(seller && sellerId && item[seller] === sellerId);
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
