import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
  untracked,
} from '@angular/core';
import { ApiClient, Page } from '@marketplace/core/api/util';
import {
  ConfigurationLayer,
  MarketStore,
} from '@marketplace/core/configuration/util';

/** What a list of markets shows. */
export interface MarketSummary {
  /** Also its address. */
  readonly market: string;
  readonly name: string;
  readonly description: string;
  readonly preset: string;
  readonly language: string;
  readonly theme: Readonly<Record<string, string>>;
}

/** A whole look to start from. */
export interface Preset {
  readonly name: string;
  /** What it is good for, in a few words. */
  readonly about: string;
  /** Its frame, some of its pages, and what it does when people click and swipe. */
  readonly configuration: ConfigurationLayer;
}

export interface NewMarket {
  readonly market: string;
  readonly name: string;
  readonly description: string;
  readonly language: string;
  readonly currency: string;
  readonly preset: string;
  /** Its modules, what it sells and its colors are where the new one starts. */
  readonly like: string;
}

/** What an agent needs to work in somebody's name. Nobody can see it a second time. */
export interface AgentKey {
  readonly key: string;
  /** From then on it opens nothing. */
  readonly until: string;
}

/** A page to try a change on. */
export interface PreviewPage {
  readonly label: string;
  /** Within the market. */
  readonly path: string;
}

/** Every market this app runs. */
@Service()
export class MarketsStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly read = signal(0);

  /** Call it where `inject()` works. */
  markets(): ResourceRef<readonly MarketSummary[] | undefined> {
    return resource({
      id: 'studio:markets',
      params: () => this.read(),
      loader: () => this.api.get<readonly MarketSummary[]>('markets'),
    });
  }

  /**
   * Those that somebody is still setting up. Nobody else sees them. Call it
   * where `inject()` works.
   */
  unopened(): ResourceRef<readonly MarketSummary[] | undefined> {
    return resource({
      id: 'studio:unopened-markets',
      params: () => this.read(),
      loader: () => this.api.get<readonly MarketSummary[]>('unopened-markets'),
    });
  }

  presets(): ResourceRef<readonly Preset[] | undefined> {
    return resource({
      id: 'studio:presets',
      loader: () => this.api.get<readonly Preset[]>('presets'),
    });
  }

  /**
   * The pages people see most. A listing is only among them once there is one:
   * its page can't be shown without. Call it where `inject()` works.
   */
  previewPages(): Signal<readonly PreviewPage[]> {
    const listing = this.example(() => 'listings');
    return computed(() => [
      { label: 'Home', path: '' },
      { label: 'Search', path: 'search/results' },
      ...(listing()
        ? [{ label: 'Listing', path: `listing/details/${listing()}` }]
        : []),
    ]);
  }

  /** The id of any one of these, such as `listings`, to have something to show. */
  example(things: () => string | undefined): Signal<string | undefined> {
    const path = () => {
      const asked = things();
      const { market } = this.market.configuration();
      return asked && `markets/${market}/${asked}`;
    };
    const page = resource({
      id: `studio:example:${untracked(path)}`,
      params: path,
      loader: ({ params }) =>
        this.api.get<Page<{ id: string }>>(params, { pageSize: 1 }),
    });
    return computed(() =>
      page.hasValue() ? page.value()?.items[0]?.id : undefined,
    );
  }

  /**
   * Makes it, for the people who run markets only: everybody else gets in once
   * somebody opens it. Rejects with a conflict when the address is taken.
   */
  async create(market: NewMarket): Promise<MarketSummary> {
    const created = await this.api.post<MarketSummary>('markets', market);
    this.refresh();
    return created;
  }

  /**
   * A key for an agent that sets up markets in the name of whoever is signed
   * in. It is one of their devices until it ends, or until they end it.
   */
  makeAgentKey(): Promise<AgentKey> {
    return this.api.post('session/devices/agents');
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.read.update((times) => times + 1);
  }
}
