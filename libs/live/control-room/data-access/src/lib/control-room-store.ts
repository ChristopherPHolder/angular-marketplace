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
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';
import {
  LiveShow,
  LiveShowDraft,
  LiveShowStatus,
  nextLiveShowStatuses,
} from '@marketplace/entities/live-show/model';
import { PlanningStore } from '@marketplace/live/planning/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<LiveShowStatus>[] = [
  { value: 'live', label: 'Put it online' },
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

/** Running a show while it is on. */
@Service()
export class ControlRoomStore {
  private readonly liveShowsLoader = inject(LiveShowLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(LiveShowRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly planning = inject(PlanningStore);
  private readonly version = signal(0);

  /** Live shows, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LiveShow> | undefined> {
    const found = this.liveShowsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<LiveShow | undefined> {
    return this.liveShowsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'scheduled' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(liveShow: LiveShow): readonly NextStep<LiveShowStatus>[] {
    const next = nextLiveShowStatuses(liveShow);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(liveShow: LiveShow, status: LiveShowStatus): Promise<LiveShow> {
    const moved = await this.repository.change(liveShow.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: LiveShowDraft): Promise<LiveShow> {
    const liveShow = await this.repository.create(draft);
    this.refresh();
    return liveShow;
  }

  async change(id: string, changes: Partial<LiveShowDraft>): Promise<LiveShow> {
    const liveShow = await this.repository.change(id, changes);
    this.refresh();
    return liveShow;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.planning.refresh();
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `camera-check`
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
        kind: `live/control-room/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
