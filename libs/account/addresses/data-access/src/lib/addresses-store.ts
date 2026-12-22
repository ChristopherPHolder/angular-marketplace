import {
  DestroyRef,
  ResourceRef,
  Service,
  computed,
  inject,
  resource,
} from '@angular/core';
import { Page } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import { AddressRepository } from '@marketplace/entities/address/data-access';
import { Address, AddressDraft } from '@marketplace/entities/address/model';

/** Nobody has more places than this. */
const ALL = 50;

/** What somebody fills in. Whose address it is, the session says. */
export type AddressAnswers = Omit<AddressDraft, 'userId'>;

/** The places of whoever is signed in. */
@Service()
export class AddressesStore {
  private readonly repository = inject(AddressRepository);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);
  private readonly owner = computed(() => this.session.user()?.id);
  private readonly shown = new Set<ResourceRef<unknown>>();

  /**
   * All of them, with the preferred ones first. Follows every change made here,
   * and keeps showing what it has meanwhile.
   */
  mine(): ResourceRef<Page<Address> | undefined> {
    const { market } = this.market.configuration();
    const addresses = resource({
      id: `addresses:${market}:${this.owner()}`,
      params: () => this.owner(),
      loader: async ({ params: userId }) => {
        const page = await this.repository.list({
          filters: { userId },
          pageSize: ALL,
        });
        return { ...page, items: [...page.items].sort(preferredFirst) };
      },
    });
    this.shown.add(addresses);
    inject(DestroyRef).onDestroy(() => this.shown.delete(addresses));
    return addresses;
  }

  async add(answers: AddressAnswers): Promise<Address> {
    const userId = this.owner();
    if (!userId)
      throw new Error('Only somebody who is signed in has addresses');
    const address = await this.repository.create({ ...answers, userId });
    if (address.preferred) await this.demoteOthers(address);
    this.refresh();
    return address;
  }

  async change(id: string, changes: Partial<AddressAnswers>): Promise<Address> {
    const address = await this.repository.change(id, changes);
    if (changes.preferred) await this.demoteOthers(address);
    this.refresh();
    return address;
  }

  async remove(id: string): Promise<void> {
    await this.repository.remove(id);
    this.refresh();
  }

  /** There is one preferred address for each use. */
  private async demoteOthers({ id, use, userId }: Address): Promise<void> {
    const { items } = await this.repository.list({
      filters: { userId, use },
      pageSize: ALL,
    });
    await Promise.all(
      items
        .filter((one) => one.preferred && one.id !== id)
        .map((one) => this.repository.change(one.id, { preferred: false })),
    );
  }

  private refresh(): void {
    for (const addresses of this.shown) addresses.reload();
  }
}

const preferredFirst = (one: Address, other: Address) =>
  Number(other.preferred) - Number(one.preferred) ||
  one.label.localeCompare(other.label);
