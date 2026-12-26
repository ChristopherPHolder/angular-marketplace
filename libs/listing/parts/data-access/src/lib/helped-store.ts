import { Service, computed, inject, resource, signal } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import {
  HelpedAnswer,
  HelpedCount,
  HelpedKind,
  helpedKey,
} from '@marketplace/listing/parts/util';

/** Which reviews and answers helped whoever is signed in, and how many others. */
@Service()
export class HelpedStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);

  private readonly mine = resource({
    params: () => {
      const person = this.session.user()?.id;
      return person ? { person, path: this.path() } : undefined;
    },
    loader: ({ params }) => this.api.get<HelpedAnswer>(params.path),
  });
  private readonly ids = computed(
    () => new Set(this.mine.hasValue() ? this.mine.value().ids : []),
  );
  /**
   * Counted again since the list was loaded. The list itself stays as it is, or
   * something would jump away from the finger that pressed it.
   */
  private readonly counted = signal<Readonly<Record<string, number>>>({});

  has(kind: HelpedKind, id: string): boolean {
    return this.ids().has(helpedKey(kind, id));
  }

  countOf(
    kind: HelpedKind,
    { id, helpful }: { readonly id: string; readonly helpful: number },
  ): number {
    return this.counted()[helpedKey(kind, id)] ?? helpful;
  }

  /** @param onlySays it stays when they had said so before */
  async toggle(kind: HelpedKind, id: string, onlySays = false): Promise<void> {
    // Whoever just signed in may have said so long ago.
    const { ids } = this.mine.hasValue()
      ? this.mine.value()
      : await this.api.get<HelpedAnswer>(this.path());
    const key = helpedKey(kind, id);
    const answer = await this.api.put<HelpedCount>(
      `${this.path()}/${kind}/${encodeURIComponent(id)}`,
      { helped: onlySays || !ids.includes(key) },
    );
    this.mine.set(answer);
    this.counted.update((all) => ({ ...all, [key]: answer.helpful }));
  }

  private path(): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/listing/helped`;
  }
}
