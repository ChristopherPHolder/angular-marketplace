import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  Article,
} from '@marketplace/entities/article/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ArticleTitlePipe } from '../article-title-pipe';

/** Up to four articles next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-article-comparison',
  imports: [ArticleTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './article-comparison.html',
  styleUrl: './article-comparison.scss',
})
export class ArticleComparison {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.articles()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.articles().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    views: [...this.compared()].sort(
      (a, b) => (b.views ?? 0) - (a.views ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Article): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ARTICLE_KIND_OPTIONS = ARTICLE_KIND_OPTIONS;
  protected readonly ARTICLE_STAGE_OPTIONS = ARTICLE_STAGE_OPTIONS;
}
