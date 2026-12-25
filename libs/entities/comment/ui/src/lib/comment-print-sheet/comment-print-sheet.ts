import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import { Comment } from '@marketplace/entities/comment/model';

import { CommentLabel } from '../comment-label/comment-label';
import { CommentTitlePipe } from '../comment-title-pipe';

/** One comment on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-comment-print-sheet',
  imports: [CommentLabel, CommentTitlePipe, DatePipe, TextPipe],
  templateUrl: './comment-print-sheet.html',
  styleUrl: './comment-print-sheet.scss',
})
export class CommentPrintSheet {
  readonly comment = input.required<Comment>();

  protected print(): void {
    globalThis.print?.();
  }
}
