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
  COMMENT_STATUSES,
  Comment,
  nextCommentStatuses,
} from '@marketplace/entities/comment/model';

import { CommentLabel } from '../comment-label/comment-label';
import { CommentTitlePipe } from '../comment-title-pipe';

/** Tick several comments to take them out as a table or move them on together. */
@Component({
  selector: 'entity-comment-bulk',
  imports: [CommentLabel, CommentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './comment-bulk.html',
  styleUrl: './comment-bulk.scss',
})
export class CommentBulk {
  readonly comments = input.required<readonly Comment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Comment['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.comments().filter(({ id }) => this.chosen().has(id));
    return COMMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCommentStatuses(one).includes(value)),
    );
  });

  protected move(status: Comment['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.comments().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = ['id', 'status', 'writtenAt'] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.comments()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
