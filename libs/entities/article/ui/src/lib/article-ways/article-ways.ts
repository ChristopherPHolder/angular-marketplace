import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Article } from '@marketplace/entities/article/model';

import { ArticleBoard } from '../article-board/article-board';
import { ArticleMonth } from '../article-month/article-month';
import { ArticleTimeline } from '../article-timeline/article-timeline';
import { ArticleComparison } from '../article-comparison/article-comparison';
import { ArticleBreakdown } from '../article-breakdown/article-breakdown';
import { ArticleWall } from '../article-wall/article-wall';
import { ArticleListSheet } from '../article-list-sheet/article-list-sheet';
import { ArticleBulk } from '../article-bulk/article-bulk';

/** The articles of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-article-ways',
  imports: [
    ArticleBoard,
    ArticleBreakdown,
    ArticleBulk,
    ArticleComparison,
    ArticleListSheet,
    ArticleMonth,
    ArticleTimeline,
    ArticleWall,
    TextPipe,
  ],
  templateUrl: './article-ways.html',
  styleUrl: './article-ways.scss',
})
export class ArticleWays {
  readonly articles = input.required<readonly Article[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Article['status'];
  }>();

  protected readonly way = signal('list');
}
