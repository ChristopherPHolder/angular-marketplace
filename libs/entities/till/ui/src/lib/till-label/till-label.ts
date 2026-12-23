import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  TILL_STATUSES,
  Till,
  tillOption,
} from '@marketplace/entities/till/model';

/** Where it stands, in a word and a color: closed, open. */
@Component({
  selector: 'entity-till-label',
  imports: [Badge, TextPipe],
  templateUrl: './till-label.html',
  styleUrl: './till-label.scss',
})
export class TillLabel {
  readonly till = input.required<Till>();

  protected readonly status = computed(() =>
    tillOption(TILL_STATUSES, this.till().status),
  );
}
