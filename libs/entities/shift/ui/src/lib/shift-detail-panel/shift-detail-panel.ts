import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SHIFT_TEAM_OPTIONS, Shift } from '@marketplace/entities/shift/model';

import { ShiftTitlePipe } from '../shift-title-pipe';

/** Everything about one shift beside a list, in groups that fold. */
@Component({
  selector: 'entity-shift-detail-panel',
  imports: [DatePipe, NumberPipe, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-detail-panel.html',
  styleUrl: './shift-detail-panel.scss',
})
export class ShiftDetailPanel {
  readonly shift = input.required<Shift>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIFT_TEAM_OPTIONS = SHIFT_TEAM_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.shift().id);
    this.copied.set(true);
  }
}
