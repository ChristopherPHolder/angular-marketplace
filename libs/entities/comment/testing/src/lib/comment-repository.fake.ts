import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { CommentRepository } from '@marketplace/entities/comment/data-access';
import {
  Comment,
  CommentDraft,
  COMMENT_KIND,
} from '@marketplace/entities/comment/model';
import { commentMother } from './comment.mother';

/** Keeps comments in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class CommentRepositoryFake extends KindRepositoryFake<
  Comment,
  CommentDraft
> {
  readonly kind = COMMENT_KIND;
  protected readonly mother = commentMother;
}

export function provideCommentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CommentRepositoryFake,
    { provide: CommentRepository, useExisting: CommentRepositoryFake },
  ]);
}
