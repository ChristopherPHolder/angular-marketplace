import { Pipe, PipeTransform } from '@angular/core';
import { Article, articleTitle } from '@marketplace/entities/article/model';

/** What it is called: `{{ article | articleTitle }}`. Nothing while there is none. */
@Pipe({ name: 'articleTitle' })
export class ArticleTitlePipe implements PipeTransform {
  transform(article: Article | null | undefined): string {
    return article ? articleTitle(article) : '';
  }
}
