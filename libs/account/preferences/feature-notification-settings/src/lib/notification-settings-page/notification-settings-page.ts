import { Component, inject, linkedSignal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  PageSections,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  DeliveryPreferences,
  NotificationPreferences,
} from '@marketplace/core/notifications/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DeliveryPreview } from '../delivery-preview/delivery-preview';
import { DeliveryTimes } from '../delivery-times/delivery-times';
import { PauseChoice } from '../pause-choice/pause-choice';
import { TopicChoices } from '../topic-choices/topic-choices';

/** What somebody hears about, where, and at which times. Every change counts at once. */
@Component({
  selector: 'account-notification-settings-page',
  imports: [
    Alert,
    DeliveryPreview,
    DeliveryTimes,
    ErrorMessage,
    LoadingState,
    PageHeading,
    PageLayout,
    PageSection,
    PageSections,
    PauseChoice,
    Slot,
    TextPipe,
    TopicChoices,
  ],
  templateUrl: './notification-settings-page.html',
  styleUrl: './notification-settings-page.scss',
})
export class NotificationSettingsPage {
  protected readonly preferences = inject(NotificationPreferences);
  /** Shows a choice at once, and takes it back when it couldn't be kept. */
  protected readonly wishes = linkedSignal(this.preferences.current);
  protected readonly saving = new Attempt(
    'We couldn’t keep that, so everything is as before. Try it again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'What we write to you', isPrivate: true }));
  }

  protected async change(changes: Partial<DeliveryPreferences>): Promise<void> {
    this.wishes.update((wishes) => ({ ...wishes, ...changes }));
    const isKept = await this.saving.run(() =>
      this.preferences.change(changes),
    );
    if (!isKept) this.wishes.set(this.preferences.current());
  }
}
