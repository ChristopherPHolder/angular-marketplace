import { Pipe, PipeTransform } from '@angular/core';
import { Comment, commentTitle } from '@marketplace/entities/comment/model';

/** What it is called: `{{ comment | commentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'commentTitle' })
export class CommentTitlePipe implements PipeTransform {
  transform(comment: Comment | null | undefined): string {
    return comment ? commentTitle(comment) : '';
  }
}
