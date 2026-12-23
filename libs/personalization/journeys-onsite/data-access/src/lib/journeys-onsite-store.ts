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
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import {
  Campaign,
  CampaignDraft,
  CampaignStatus,
  nextCampaignStatuses,
} from '@marketplace/entities/campaign/model';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';
import { Segment } from '@marketplace/entities/segment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CampaignStatus>[] = [
  { value: 'paused', label: 'Pause' },
  { value: 'running', label: 'Start' },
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

/** Guided steps across several visits. */
@Service()
export class JourneysOnsiteStore {
  private readonly campaignsLoader = inject(CampaignLoader);
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly repository = inject(CampaignRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Campaigns, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Campaign> | undefined> {
    const found = this.campaignsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Campaign | undefined> {
    return this.campaignsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(campaign: Campaign): readonly NextStep<CampaignStatus>[] {
    const next = nextCampaignStatuses(campaign);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(campaign: Campaign, status: CampaignStatus): Promise<Campaign> {
    const moved = await this.repository.change(campaign.id, { status });
    this.refresh();
    return moved;
  }

  async plan(draft: CampaignDraft): Promise<Campaign> {
    const campaign = await this.repository.create(draft);
    this.refresh();
    return campaign;
  }

  async change(id: string, changes: Partial<CampaignDraft>): Promise<Campaign> {
    const campaign = await this.repository.change(id, changes);
    this.refresh();
    return campaign;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  segments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Segment> | undefined> {
    return this.segmentsLoader.list(request);
  }

  segment(id: () => string | undefined): ResourceRef<Segment | undefined> {
    return this.segmentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `design-a-journey`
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
        kind: `personalization/journeys-onsite/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
