import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Till, tillDifference } from '@marketplace/entities/till/model';

/** What people look for in a till. Every larger view has it in it. */
@Component({
  selector: 'entity-till-highlight',
  imports: [Badge, MoneyPipe, TextPipe],
  templateUrl: './till-highlight.html',
  styleUrl: './till-highlight.scss',
})
export class TillHighlight {
  readonly till = input.required<Till>();

  protected readonly difference = computed(() => tillDifference(this.till()));
}
