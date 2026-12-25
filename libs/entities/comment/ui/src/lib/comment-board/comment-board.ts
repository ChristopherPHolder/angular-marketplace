import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { COMMENT_STATUSES, Comment } from '@marketplace/entities/comment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CommentTitlePipe } from '../comment-title-pipe';

/** Comments in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-comment-board',
  imports: [CommentTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './comment-board.html',
  styleUrl: './comment-board.scss',
})
export class CommentBoard {
  readonly comments = input.required<readonly Comment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    COMMENT_STATUSES.map((status) => {
      const all = this.comments().filter((one) => one.status === status.value);
      return { status, all };
    }),
  );
}
