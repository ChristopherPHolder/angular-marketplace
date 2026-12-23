import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Repair, isRepairLate } from '@marketplace/entities/repair/model';

/** What people look for in a repair. Every larger view has it in it. */
@Component({
  selector: 'entity-repair-highlight',
  imports: [Badge, TextPipe],
  templateUrl: './repair-highlight.html',
  styleUrl: './repair-highlight.scss',
})
export class RepairHighlight {
  readonly repair = input.required<Repair>();

  protected readonly late = computed(() => isRepairLate(this.repair()));
}
