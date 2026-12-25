import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  COMMENT_STATUSES,
  Comment,
  nextCommentStatuses,
} from '@marketplace/entities/comment/model';

/** Every status one comment can have, where it is now and what may come next. */
@Component({
  selector: 'entity-comment-flow',
  imports: [TextPipe],
  templateUrl: './comment-flow.html',
  styleUrl: './comment-flow.scss',
})
export class CommentFlow {
  readonly comment = input.required<Comment>();

  protected readonly looking = linkedSignal(() => this.comment().status);
  protected readonly steps = computed(() => {
    const next = nextCommentStatuses(this.comment());
    return COMMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.comment().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCommentStatuses({
      ...this.comment(),
      status: this.looking(),
    });
    return COMMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
