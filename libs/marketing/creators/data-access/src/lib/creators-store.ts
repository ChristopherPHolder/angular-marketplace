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
import { NextStep } from '@marketplace/core/processes/util';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import {
  Partner,
  PartnerDraft,
  PartnerStatus,
  nextPartnerStatuses,
} from '@marketplace/entities/partner/model';
import { PartnersStore } from '@marketplace/marketing/partners/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PartnerStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'ended', label: 'End it', isFinal: true },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** People who make pictures and videos about what is sold here. */
@Service()
export class CreatorsStore {
  private readonly partnersLoader = inject(PartnerLoader);
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly repository = inject(PartnerRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly partnersStore = inject(PartnersStore);
  private readonly version = signal(0);

  /** Partners, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Partner> | undefined> {
    const found = this.partnersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Partner | undefined> {
    return this.partnersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'applied' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(partner: Partner): readonly NextStep<PartnerStatus>[] {
    const next = nextPartnerStatuses(partner);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(partner: Partner, status: PartnerStatus): Promise<Partner> {
    const moved = await this.repository.change(partner.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PartnerDraft): Promise<Partner> {
    const partner = await this.repository.create(draft);
    this.refresh();
    return partner;
  }

  async change(id: string, changes: Partial<PartnerDraft>): Promise<Partner> {
    const partner = await this.repository.change(id, changes);
    this.refresh();
    return partner;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.partnersStore.refresh();
  }

  mediaAssets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MediaAsset> | undefined> {
    return this.mediaAssetsLoader.list(request);
  }

  mediaAsset(
    id: () => string | undefined,
  ): ResourceRef<MediaAsset | undefined> {
    return this.mediaAssetsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `creator-brief`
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
        kind: `marketing/creators/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
