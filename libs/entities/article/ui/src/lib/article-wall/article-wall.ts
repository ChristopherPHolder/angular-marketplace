import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Article } from '@marketplace/entities/article/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ArticleTitlePipe } from '../article-title-pipe';

/** The articles by their picture, large enough to recognise. */
@Component({
  selector: 'entity-article-wall',
  imports: [ArticleTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './article-wall.html',
  styleUrl: './article-wall.scss',
})
export class ArticleWall {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.articles().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.articles().length - this.pictured().length,
  );
}
