import type { Article, ArticleInput } from './articles';
import type { Selection, SelectionInput } from './selections';

/** What can be asked for, by its name in their addresses. */
export interface ContentSystemRecords {
  readonly articles: Article;
  readonly selections: Selection;
}
export type ContentSystemResource = keyof ContentSystemRecords;

/** What can be made and changed. */
export interface ContentSystemInputs {
  readonly articles: ArticleInput;
  readonly selections: SelectionInput;
}
