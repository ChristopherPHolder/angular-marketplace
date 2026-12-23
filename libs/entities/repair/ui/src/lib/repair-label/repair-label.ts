import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  REPAIR_STATUSES,
  Repair,
  repairOption,
} from '@marketplace/entities/repair/model';

/** Where it stands, in a word and a color: received, waiting for a yes, in work, ready to collect, returned, cancelled. */
@Component({
  selector: 'entity-repair-label',
  imports: [Badge, TextPipe],
  templateUrl: './repair-label.html',
  styleUrl: './repair-label.scss',
})
export class RepairLabel {
  readonly repair = input.required<Repair>();

  protected readonly status = computed(() =>
    repairOption(REPAIR_STATUSES, this.repair().status),
  );
}
