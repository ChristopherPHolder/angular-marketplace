import { Component, computed, input } from '@angular/core';
import { DatePipe, NumberPipe } from '@marketplace/core/localization/ui';

import { Shift, shiftHours } from '@marketplace/entities/shift/model';

/** What people look for in a shift. Every larger view has it in it. */
@Component({
  selector: 'entity-shift-highlight',
  imports: [DatePipe, NumberPipe],
  templateUrl: './shift-highlight.html',
  styleUrl: './shift-highlight.scss',
})
export class ShiftHighlight {
  readonly shift = input.required<Shift>();

  protected readonly hours = computed(() => shiftHours(this.shift()));
}
