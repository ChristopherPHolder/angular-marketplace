import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Combobox } from '@marketplace/design-system/combobox';
import {
  Notification,
  notificationTitle,
} from '@marketplace/entities/notification/model';

import type { FormValueControl } from '@angular/forms/signals';
import { NotificationLabel } from '../notification-label/notification-label';

/** Chooses one of several notifications by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-notification-picker',
  imports: [Combobox, NotificationLabel, TextPipe],
  templateUrl: './notification-picker.html',
  styleUrl: './notification-picker.scss',
})
export class NotificationPicker implements FormValueControl<string> {
  readonly notifications = input.required<readonly Notification[]>();
  /** The id of the chosen one. */
  readonly value = model('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  readonly searched = output<string>();

  protected readonly options = computed(() =>
    this.notifications().map((notification) => ({
      value: notification.id,
      label: notificationTitle(notification),
      hint: notification.topic,
    })),
  );
  protected readonly chosen = computed(() =>
    this.notifications().find(({ id }) => id === this.value()),
  );
}
