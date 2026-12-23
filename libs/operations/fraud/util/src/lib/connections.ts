import { Address } from '@marketplace/entities/address/model';
import { Order } from '@marketplace/entities/order/model';
import { Payment } from '@marketplace/entities/payment/model';
import { User } from '@marketplace/entities/user/model';

export type SharedKind = 'means' | 'address' | 'phone';

/** Something more than one account uses. */
export interface SharedThing {
  readonly id: string;
  readonly kind: SharedKind;
  /** Such as `Card ending in 4207`. */
  readonly name: string;
}

export interface ConnectedAccount {
  readonly id: string;
  readonly name: string;
  readonly isBlocked: boolean;
}

/** Who has what with whom. The first account is the one it is about. */
export interface Connections {
  readonly accounts: readonly ConnectedAccount[];
  readonly things: readonly SharedThing[];
  readonly links: readonly {
    readonly accountId: string;
    readonly thingId: string;
  }[];
}

/** More than this nobody sees through. */
const MOST_ACCOUNTS = 16;

/** The card or bank account behind a payment. A wallet or gift card says nothing. */
export const meansOf = ({
  method,
  methodText,
}: Pick<Payment, 'method' | 'methodText'>): string | undefined =>
  (method === 'card' || method === 'bank-transfer') && /\d{4}/.test(methodText)
    ? `means ${methodText.toLowerCase()}`
    : undefined;

const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\d]+/gu, '');

/** What accounts pay with, and where they have things sent. */
export class ThingsOfAccounts {
  private readonly things = new Map<string, SharedThing>();
  private readonly accountsOf = new Map<string, Set<string>>();
  private readonly thingsOf = new Map<string, Set<string>>();
  /** Two addresses with the same street are one thing. */
  private readonly aliases = new Map<string, string>();

  constructor({
    users,
    payments,
    orders,
    addresses,
  }: {
    readonly users: readonly User[];
    readonly payments: readonly Payment[];
    readonly orders: readonly Order[];
    readonly addresses: readonly Address[];
  }) {
    for (const { id, phone } of users) {
      if (phone) {
        this.add(id, {
          id: `phone ${plain(phone)}`,
          kind: 'phone',
          name: phone,
        });
      }
    }
    for (const payment of payments) {
      const id = meansOf(payment);
      if (id) {
        this.add(payment.payerId, {
          id,
          kind: 'means',
          name: payment.methodText,
        });
      }
    }
    for (const { id, street, postalCode, city } of addresses) {
      const address = `address ${plain(street + postalCode)}`;
      this.aliases.set(id, address);
      this.things.set(address, {
        id: address,
        kind: 'address',
        name: `${street}, ${city}`,
      });
    }
    // Only where something was really sent to. People keep addresses of friends.
    for (const { buyerId, addressId } of orders) {
      const address = this.things.get(this.aliases.get(addressId) ?? '');
      if (address) this.add(buyerId, address);
    }
  }

  /** How many other accounts use the same. */
  othersWith(accountId: string, thingId: string | undefined): number {
    if (!thingId) return 0;
    const all = this.accountsOf.get(this.aliases.get(thingId) ?? thingId);
    return all ? all.size - (all.has(accountId) ? 1 : 0) : 0;
  }

  /** Everybody this account has something in common with, and whom they do. */
  around(accountId: string, users: ReadonlyMap<string, User>): Connections {
    const accounts = new Set([accountId]);
    const things = new Set<string>();
    // Grows while it goes: those found last are asked as well.
    for (const id of accounts) {
      for (const thingId of this.thingsOf.get(id) ?? []) {
        if (!this.othersWith(id, thingId)) continue;
        for (const other of this.accountsOf.get(thingId) ?? []) {
          if (accounts.size < MOST_ACCOUNTS) accounts.add(other);
        }
        things.add(thingId);
      }
    }
    const isKnown = ({ accountId: id }: { readonly accountId: string }) =>
      accounts.has(id);
    return {
      accounts: [...accounts].map((id) => {
        const user = users.get(id);
        return {
          id,
          name: user?.name ?? id,
          isBlocked: user?.status === 'blocked',
        };
      }),
      things: [...things].flatMap((id) => this.things.get(id) ?? []),
      links: [...things].flatMap((thingId) =>
        [...(this.accountsOf.get(thingId) ?? [])]
          .map((id) => ({ accountId: id, thingId }))
          .filter(isKnown),
      ),
    };
  }

  private add(accountId: string, thing: SharedThing): void {
    this.things.set(thing.id, thing);
    addTo(this.accountsOf, thing.id, accountId);
    addTo(this.thingsOf, accountId, thing.id);
  }
}

function addTo(map: Map<string, Set<string>>, key: string, value: string) {
  const known = map.get(key) ?? new Set();
  map.set(key, known.add(value));
}
