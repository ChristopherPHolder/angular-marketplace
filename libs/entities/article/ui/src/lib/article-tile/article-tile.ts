import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  ARTICLE_KIND_OPTIONS,
  Article,
  articleOption,
} from '@marketplace/entities/article/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ArticleTitlePipe } from '../article-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-article-tile',
  imports: [ArticleTitlePipe, Badge, CardLink, Image, MarketLink, TextPipe],
  templateUrl: './article-tile.html',
  styleUrl: './article-tile.scss',
})
export class ArticleTile {
  readonly article = input.required<Article>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    articleOption(ARTICLE_KIND_OPTIONS, this.article().kind),
  );
}
