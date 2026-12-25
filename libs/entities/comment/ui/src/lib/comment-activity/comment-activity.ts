import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Comment } from '@marketplace/entities/comment/model';

import { CommentTitlePipe } from '../comment-title-pipe';

/** What happened to one comment and what is still ahead, from its dates. */
@Component({
  selector: 'entity-comment-activity',
  imports: [CommentTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './comment-activity.html',
  styleUrl: './comment-activity.scss',
})
export class CommentActivity {
  readonly comment = input.required<Comment>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Written', at: this.comment().writtenAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
