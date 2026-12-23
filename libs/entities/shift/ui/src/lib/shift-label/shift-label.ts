import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SHIFT_STATUSES,
  Shift,
  shiftOption,
} from '@marketplace/entities/shift/model';

/** Where it stands, in a word and a color: nobody yet, planned, confirmed, to swap, done, cancelled. */
@Component({
  selector: 'entity-shift-label',
  imports: [Badge, TextPipe],
  templateUrl: './shift-label.html',
  styleUrl: './shift-label.scss',
})
export class ShiftLabel {
  readonly shift = input.required<Shift>();

  protected readonly status = computed(() =>
    shiftOption(SHIFT_STATUSES, this.shift().status),
  );
}
