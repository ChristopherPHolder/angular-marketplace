import { Component, computed, input } from '@angular/core';
import { DatePipe, NumberPipe } from '@marketplace/core/localization/ui';

import { Absence, absenceDays } from '@marketplace/entities/absence/model';

/** What people look for in an absence. Every larger view has it in it. */
@Component({
  selector: 'entity-absence-highlight',
  imports: [DatePipe, NumberPipe],
  templateUrl: './absence-highlight.html',
  styleUrl: './absence-highlight.scss',
})
export class AbsenceHighlight {
  readonly absence = input.required<Absence>();

  protected readonly days = computed(() => absenceDays(this.absence()));
}
