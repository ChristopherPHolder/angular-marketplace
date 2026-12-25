import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { COMMENT_STATUSES, Comment } from '@marketplace/entities/comment/model';

/** How many comments there are of each kind. */
@Component({
  selector: 'entity-comment-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './comment-breakdown.html',
  styleUrl: './comment-breakdown.scss',
})
export class CommentBreakdown {
  readonly comments = input.required<readonly Comment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      COMMENT_STATUSES;
    const all = this.comments();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
