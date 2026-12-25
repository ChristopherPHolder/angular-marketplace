import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Comment } from '@marketplace/entities/comment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CommentLabel } from '../comment-label/comment-label';
import { CommentTitlePipe } from '../comment-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-comment-row',
  imports: [
    CardLink,
    CommentLabel,
    CommentTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './comment-row.html',
  styleUrl: './comment-row.scss',
})
export class CommentRow {
  readonly comment = input.required<Comment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
