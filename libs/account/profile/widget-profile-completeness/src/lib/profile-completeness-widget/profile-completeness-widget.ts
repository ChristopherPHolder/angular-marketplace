import { Component, computed, inject } from '@angular/core';
import {
  Profile,
  ProfilePart,
  profilePoints,
} from '@marketplace/account/profile/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Checklist, ChecklistItem } from '@marketplace/design-system/checklist';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ProfileCompletenessOptions,
  readProfileCompletenessOptions,
} from '../profile-completeness-options';

interface Step {
  readonly done: { readonly label: string };
  readonly text: string;
  readonly link: string;
}

const PROFILE = 'account/profile/profile';

const PARTS: Readonly<Record<ProfilePart, Step>> = {
  picture: {
    done: { label: 'A picture of you' },
    text: 'Add a picture of you',
    link: PROFILE,
  },
  about: {
    done: { label: 'A few words about you' },
    text: 'Write a few words about you',
    link: PROFILE,
  },
  city: {
    done: { label: 'Where you are' },
    text: 'Say where you are',
    link: PROFILE,
  },
  verified: {
    done: { label: 'We know that you are you' },
    text: 'Show us that you are you',
    link: 'account/verification/identity-check',
  },
};

/** What makes others trust somebody, and what of it is still missing. */
@Component({
  selector: 'account-profile-completeness-widget',
  imports: [
    Checklist,
    ChecklistItem,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './profile-completeness-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ProfileCompletenessWidget {
  protected readonly options = readProfileCompletenessOptions(
    injectWidget<ProfileCompletenessOptions>().options,
  );
  protected readonly parts = PARTS;
  protected readonly me = inject(Profile).mine();
  protected readonly points = computed(() => {
    const me = this.me.hasValue() ? this.me.value() : undefined;
    return me && profilePoints(me);
  });
  protected readonly missing = computed(
    () => this.points()?.filter(({ isThere }) => !isThere).length ?? 0,
  );
}
