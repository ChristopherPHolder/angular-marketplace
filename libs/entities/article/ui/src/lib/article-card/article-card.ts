import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Article } from '@marketplace/entities/article/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ArticleHighlight } from '../article-highlight/article-highlight';
import { ArticleLabel } from '../article-label/article-label';
import { ArticleTitlePipe } from '../article-title-pipe';

/** Article for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-article-card',
  imports: [
    ArticleHighlight,
    ArticleLabel,
    ArticleTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './article-card.html',
  styleUrl: './article-card.scss',
})
export class ArticleCard {
  readonly article = input.required<Article>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
