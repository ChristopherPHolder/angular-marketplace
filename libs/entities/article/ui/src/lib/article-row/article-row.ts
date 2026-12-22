import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  ARTICLE_KIND_OPTIONS,
  Article,
  articleOption,
} from '@marketplace/entities/article/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ArticleLabel } from '../article-label/article-label';
import { ArticleTitlePipe } from '../article-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-article-row',
  imports: [
    ArticleLabel,
    ArticleTitlePipe,
    Badge,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './article-row.html',
  styleUrl: './article-row.scss',
})
export class ArticleRow {
  readonly article = input.required<Article>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    articleOption(ARTICLE_KIND_OPTIONS, this.article().kind),
  );
}
