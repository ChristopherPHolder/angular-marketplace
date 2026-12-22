import { Component, computed, input, output } from '@angular/core';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

const ICONS: Record<AlertTone, string> = {
  info: 'M10 9v4.5M10 6.5v.01',
  success: 'm6.5 10.5 2.5 2.5 4.5-5.5',
  warning: 'M10 6v5M10 13.5v.01',
  danger: 'm7 7 6 6m0-6-6 6',
};

/** Says something about the part of the page it stands in. */
@Component({
  selector: 'ds-alert',
  templateUrl: './alert.html',
  styleUrl: './alert.scss',
  host: {
    '[attr.role]': 'urgent() ? "alert" : "status"',
    '[attr.data-tone]': 'tone()',
  },
})
export class Alert {
  readonly tone = input<AlertTone>('info');
  readonly heading = input('');
  /** Names the button that closes it. Without it there is no such button. */
  readonly closeLabel = input('');
  /** The alert stays: whoever shows it takes it away. */
  readonly closed = output<void>();

  protected readonly icon = computed(() => ICONS[this.tone()]);
  /** Screen readers interrupt what they are reading for these. */
  protected readonly urgent = computed(
    () => this.tone() === 'danger' || this.tone() === 'warning',
  );
}
