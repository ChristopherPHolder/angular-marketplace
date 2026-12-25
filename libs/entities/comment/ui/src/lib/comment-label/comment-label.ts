import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  COMMENT_STATUSES,
  Comment,
  commentOption,
} from '@marketplace/entities/comment/model';

/** Where it stands, in a word and a color: published, hidden. */
@Component({
  selector: 'entity-comment-label',
  imports: [Badge, TextPipe],
  templateUrl: './comment-label.html',
  styleUrl: './comment-label.scss',
})
export class CommentLabel {
  readonly comment = input.required<Comment>();

  protected readonly status = computed(() =>
    commentOption(COMMENT_STATUSES, this.comment().status),
  );
}
