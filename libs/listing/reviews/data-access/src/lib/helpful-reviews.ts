import { Service, computed, inject, resource, signal } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import { HelpedAnswer, HelpedCount } from '@marketplace/listing/reviews/util';

/** Which reviews helped whoever is signed in, and how many others. */
@Service()
export class HelpfulReviews {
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
   * a review would jump away from the finger that pressed it.
   */
  private readonly counted = signal<Readonly<Record<string, number>>>({});

  has(reviewId: string): boolean {
    return this.ids().has(reviewId);
  }

  countOf({ id, helpful }: { readonly id: string; readonly helpful: number }) {
    return this.counted()[id] ?? helpful;
  }

  /** @param onlySays it stays when they had said so before */
  async toggle(reviewId: string, onlySays = false): Promise<void> {
    // Whoever just signed in may have said so long ago.
    const { ids } = this.mine.hasValue()
      ? this.mine.value()
      : await this.api.get<HelpedAnswer>(this.path());
    const answer = await this.api.put<HelpedCount>(
      `${this.path()}/${encodeURIComponent(reviewId)}`,
      { helped: onlySays || !ids.includes(reviewId) },
    );
    this.mine.set(answer);
    this.counted.update((all) => ({ ...all, [reviewId]: answer.helpful }));
  }

  private path(): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/listing/reviews/helped`;
  }
}
