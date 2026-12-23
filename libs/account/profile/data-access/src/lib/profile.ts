import {
  DestroyRef,
  ResourceRef,
  Service,
  computed,
  inject,
} from '@angular/core';
import { Picture } from '@marketplace/core/media/util';
import { Session } from '@marketplace/core/session/util';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';

/** What somebody can say about themselves. */
export type ProfileAnswers = Partial<
  Pick<UserDraft, 'name' | 'city' | 'about' | 'phone' | 'language'>
> & {
  /** `null` takes it away: JSON has no `undefined`. */
  readonly picture?: Picture | null;
};

/** Whoever is signed in, the way others see them. */
@Service()
export class Profile {
  private readonly loader = inject(UserLoader);
  private readonly repository = inject(UserRepository);
  private readonly session = inject(Session);
  private readonly id = computed(() => this.session.user()?.id);
  private readonly shown = new Set<ResourceRef<unknown>>();

  /** Follows what is saved here. Call it where a component is created. */
  mine(): ResourceRef<User | undefined> {
    const me = this.loader.one(this.id);
    this.shown.add(me);
    inject(DestroyRef).onDestroy(() => this.shown.delete(me));
    return me;
  }

  async save(answers: ProfileAnswers): Promise<void> {
    const id = this.id();
    if (!id) throw new Error('Only somebody who is signed in has a profile');
    await this.repository.change(id, answers as Partial<UserDraft>);
    for (const one of this.shown) one.reload();
  }
}
