import { Component, booleanAttribute, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Comment } from '@marketplace/entities/comment/model';

import { CommentPrintSheet } from '../comment-print-sheet/comment-print-sheet';
import { CommentActivity } from '../comment-activity/comment-activity';
import { CommentFlow } from '../comment-flow/comment-flow';

/** More ways to look at one comment. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-comment-inspector',
  imports: [CommentActivity, CommentFlow, CommentPrintSheet, TextPipe],
  templateUrl: './comment-inspector.html',
  styleUrl: './comment-inspector.scss',
})
export class CommentInspector {
  readonly comment = input.required<Comment>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly way = signal('');
}
