import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Comment,
  CommentDraft,
  COMMENT_KIND,
} from '@marketplace/entities/comment/model';

/** The comments of the current market, from our own backend. */
@Service()
export class CommentRepository extends KindRepository<Comment, CommentDraft> {
  readonly kind = COMMENT_KIND;
}
