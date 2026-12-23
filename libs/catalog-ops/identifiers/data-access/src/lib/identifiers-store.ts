import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';
import { Certificate } from '@marketplace/entities/certificate/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Barcodes and numbers that name products. */
@Service()
export class IdentifiersStore {
  private readonly itemsLoader = inject(ItemLoader);
  private readonly certificatesLoader = inject(CertificateLoader);
  private readonly repository = inject(ItemRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Items, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    const found = this.itemsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: ItemDraft): Promise<Item> {
    const item = await this.repository.create(draft);
    this.refresh();
    return item;
  }

  async change(id: string, changes: Partial<ItemDraft>): Promise<Item> {
    const item = await this.repository.change(id, changes);
    this.refresh();
    return item;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  certificates(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Certificate> | undefined> {
    return this.certificatesLoader.list(request);
  }

  certificate(
    id: () => string | undefined,
  ): ResourceRef<Certificate | undefined> {
    return this.certificatesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `claim-an-identifier-range`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `catalog-ops/identifiers/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
