import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ARTICLE_STATUSES,
  Article,
  nextArticleStatuses,
} from '@marketplace/entities/article/model';

import { ArticleLabel } from '../article-label/article-label';
import { ArticleTitlePipe } from '../article-title-pipe';

/** Tick several articles to take them out as a table or move them on together. */
@Component({
  selector: 'entity-article-bulk',
  imports: [ArticleLabel, ArticleTitlePipe, NumberPipe, TextPipe],
  templateUrl: './article-bulk.html',
  styleUrl: './article-bulk.scss',
})
export class ArticleBulk {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Article['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.articles().filter(({ id }) => this.chosen().has(id));
    return ARTICLE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextArticleStatuses(one).includes(value)),
    );
  });

  protected move(status: Article['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.articles().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'stage',
      'views',
      'publishAt',
      'unlisted',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.articles()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
