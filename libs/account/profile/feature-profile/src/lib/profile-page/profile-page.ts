import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { Profile } from '@marketplace/account/profile/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { KindCard } from '@marketplace/core/kinds/ui';
import {
  PageHeading,
  PageLayout,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { Languages } from '@marketplace/core/localization/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { User } from '@marketplace/entities/user/model';
import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { ProfilePicture } from '../profile-picture/profile-picture';

/** What somebody says about themselves, next to what others see of it. */
@Component({
  selector: 'account-profile-page',
  imports: [
    Alert,
    ErrorMessage,
    KindCard,
    LoadingState,
    PageHeading,
    PageLayout,
    ProfilePicture,
    SchemaForm,
    Slot,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage {
  protected readonly userViews = USER_VIEWS;
  private readonly profile = inject(Profile);
  private readonly languages = inject(Languages);

  protected readonly me = this.profile.mine();
  protected readonly saving = new Attempt();
  protected readonly isSaved = signal(false);

  protected readonly schema: FormSchema = {
    fields: [
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        required: true,
        max: 60,
        autocomplete: 'name',
      },
      {
        name: 'about',
        label: 'About you',
        type: 'long-text',
        max: 600,
        help: 'What you are into, and what you know a lot about.',
      },
      {
        name: 'city',
        label: 'City',
        type: 'text',
        max: 60,
        autocomplete: 'address-level2',
      },
      {
        name: 'phone',
        label: 'Phone',
        type: 'phone',
        autocomplete: 'tel',
        help: 'Only you see it on your profile.',
      },
      {
        name: 'language',
        label: 'Language',
        type: 'choice',
        required: true,
        options: this.languages.all.map(({ code, name }) => ({
          value: code,
          label: name,
        })),
        help: 'We write to you in it.',
      },
    ],
  };

  /** Stays the same while somebody types, or the form would start again. */
  protected readonly answers = computed(
    (): FormValues => {
      const { name, about, city, phone, language } = this.known() ?? {};
      return { name, about, city, phone, language };
    },
    { equal: isSame },
  );
  /** What was typed and not saved yet. */
  private readonly typed = linkedSignal<FormValues, FormValues>({
    source: this.answers,
    computation: () => ({}),
  });
  /** How others will see it. */
  protected readonly preview = computed((): User | undefined => {
    const user = this.known();
    return user && { ...user, ...this.typed() };
  });
  private readonly known = computed(() =>
    this.me.hasValue() ? this.me.value() : undefined,
  );

  constructor() {
    describePage(() => ({ title: 'Profile', isPrivate: true }));
  }

  protected follow(answers: FormValues): void {
    this.isSaved.set(false);
    this.typed.set(answers);
  }

  protected save(answers: FormValues): Promise<void> {
    return this.keep(() => this.profile.save(answers));
  }

  protected keepPicture(picture: Picture | null): Promise<void> {
    return this.keep(() => this.profile.save({ picture }));
  }

  private async keep(saves: () => Promise<void>): Promise<void> {
    this.isSaved.set(false);
    this.isSaved.set(await this.saving.run(saves));
  }
}

function isSame(a: FormValues, b: FormValues): boolean {
  return Object.keys(a).every((name) => Object.is(a[name], b[name]));
}
