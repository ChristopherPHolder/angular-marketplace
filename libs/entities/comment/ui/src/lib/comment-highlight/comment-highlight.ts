import { Component, input } from '@angular/core';

import { Comment } from '@marketplace/entities/comment/model';

/** What people look for in a comment. Every larger view has it in it. */
@Component({
  selector: 'entity-comment-highlight',

  templateUrl: './comment-highlight.html',
  styleUrl: './comment-highlight.scss',
})
export class CommentHighlight {
  readonly comment = input.required<Comment>();
}
