import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Comment } from '@marketplace/entities/comment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CommentHighlight } from '../comment-highlight/comment-highlight';
import { CommentLabel } from '../comment-label/comment-label';
import { CommentTitlePipe } from '../comment-title-pipe';

/** Comment for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-comment-card',
  imports: [
    Card,
    CardLink,
    CommentHighlight,
    CommentLabel,
    CommentTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './comment-card.html',
  styleUrl: './comment-card.scss',
})
export class CommentCard {
  readonly comment = input.required<Comment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
