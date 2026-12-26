import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Comment } from '@marketplace/entities/comment/model';
import { CommentRepository } from './comment-repository';

/** Loads comments for a page, and follows what is asked for. */
@Service()
export class CommentLoader extends KindLoader<Comment> {
  protected readonly repository = inject(CommentRepository);
}
