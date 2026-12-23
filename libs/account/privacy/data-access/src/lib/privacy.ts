import {
  ResourceRef,
  Service,
  computed,
  inject,
  resource,
} from '@angular/core';
import {
  ClosingRequest,
  ClosingState,
  RecordCount,
} from '@marketplace/account/privacy/util';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';

type Entry = Readonly<Record<string, unknown>>;

/** What the market knows about whoever is signed in, and how to end that. */
@Service()
export class Privacy {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);
  /** Nothing for visitors: nobody knows anything about them. */
  private readonly personId = computed(() => this.session.user()?.id);

  counts(): ResourceRef<readonly RecordCount[] | undefined> {
    return resource({
      params: this.personId,
      loader: () => this.api.get<readonly RecordCount[]>(this.path('records')),
    });
  }

  records(kind: string): Promise<readonly Entry[]> {
    return this.api.get(this.path(`records/${kind}`));
  }

  closing(): ResourceRef<ClosingState | undefined> {
    return resource({
      params: this.personId,
      loader: () => this.api.get<ClosingState>(this.path('closing')),
    });
  }

  /** Works only for somebody who confirmed a moment ago that it is them. */
  close(request: ClosingRequest): Promise<ClosingState> {
    return this.api.post(this.path('closing'), request);
  }

  keep(): Promise<void> {
    return this.api.delete(this.path('closing'));
  }

  private path(what: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/account/privacy/${what}`;
  }
}
