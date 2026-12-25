import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Comment } from '@marketplace/entities/comment/model';

import { CommentBoard } from '../comment-board/comment-board';
import { CommentMonth } from '../comment-month/comment-month';
import { CommentTimeline } from '../comment-timeline/comment-timeline';
import { CommentBreakdown } from '../comment-breakdown/comment-breakdown';
import { CommentBulk } from '../comment-bulk/comment-bulk';

/** The comments of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-comment-ways',
  imports: [
    CommentBoard,
    CommentBreakdown,
    CommentBulk,
    CommentMonth,
    CommentTimeline,
    TextPipe,
  ],
  templateUrl: './comment-ways.html',
  styleUrl: './comment-ways.scss',
})
export class CommentWays {
  readonly comments = input.required<readonly Comment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Comment['status'];
  }>();

  protected readonly way = signal('list');
}
