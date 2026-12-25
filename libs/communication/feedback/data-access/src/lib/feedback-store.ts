import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';

/** What people think of the market. */
@Service()
export class FeedbackStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'communication/feedback';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
}
