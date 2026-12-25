import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Comment } from '@marketplace/entities/comment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CommentTitlePipe } from '../comment-title-pipe';

/** Comments in the order of written, month by month. */
@Component({
  selector: 'entity-comment-timeline',
  imports: [CommentTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './comment-timeline.html',
  styleUrl: './comment-timeline.scss',
})
export class CommentTimeline {
  readonly comments = input.required<readonly Comment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.comments()
      .filter((one) => one.writtenAt)
      .sort((a, b) => (a.writtenAt ?? '').localeCompare(b.writtenAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Comment[]>();
    for (const one of dated) {
      const month = (one.writtenAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
