import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Article } from '@marketplace/entities/article/model';

import { ArticleDetailPanel } from '../article-detail-panel/article-detail-panel';
import { ArticlePrintSheet } from '../article-print-sheet/article-print-sheet';
import { ArticleQuickEdit } from '../article-quick-edit/article-quick-edit';
import { ArticleActivity } from '../article-activity/article-activity';
import { ArticleFlow } from '../article-flow/article-flow';

/** More ways to look at one article. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-article-inspector',
  imports: [
    ArticleActivity,
    ArticleDetailPanel,
    ArticleFlow,
    ArticlePrintSheet,
    ArticleQuickEdit,
    TextPipe,
  ],
  templateUrl: './article-inspector.html',
  styleUrl: './article-inspector.scss',
})
export class ArticleInspector {
  readonly article = input.required<Article>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Article>>();

  protected readonly way = signal('');
}
