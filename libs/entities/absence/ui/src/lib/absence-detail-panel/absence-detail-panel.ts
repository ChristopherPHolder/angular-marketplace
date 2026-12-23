import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  Absence,
} from '@marketplace/entities/absence/model';

import { AbsenceTitlePipe } from '../absence-title-pipe';

/** Everything about one absence beside a list, in groups that fold. */
@Component({
  selector: 'entity-absence-detail-panel',
  imports: [AbsenceTitlePipe, DatePipe, TextPipe],
  templateUrl: './absence-detail-panel.html',
  styleUrl: './absence-detail-panel.scss',
})
export class AbsenceDetailPanel {
  readonly absence = input.required<Absence>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ABSENCE_KIND_OPTIONS = ABSENCE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.absence().id);
    this.copied.set(true);
  }
}
