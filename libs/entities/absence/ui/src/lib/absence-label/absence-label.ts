import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ABSENCE_STATUSES,
  Absence,
  absenceOption,
} from '@marketplace/entities/absence/model';

/** Where it stands, in a word and a color: asked for, approved, declined, withdrawn. */
@Component({
  selector: 'entity-absence-label',
  imports: [Badge, TextPipe],
  templateUrl: './absence-label.html',
  styleUrl: './absence-label.scss',
})
export class AbsenceLabel {
  readonly absence = input.required<Absence>();

  protected readonly status = computed(() =>
    absenceOption(ABSENCE_STATUSES, this.absence().status),
  );
}
