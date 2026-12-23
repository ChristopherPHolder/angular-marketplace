import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SHIFT_TEAM_OPTIONS,
  Shift,
  shiftOption,
} from '@marketplace/entities/shift/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShiftLabel } from '../shift-label/shift-label';
import { ShiftTitlePipe } from '../shift-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-shift-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ShiftLabel,
    ShiftTitlePipe,
    TextPipe,
  ],
  templateUrl: './shift-row.html',
  styleUrl: './shift-row.scss',
})
export class ShiftRow {
  readonly shift = input.required<Shift>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly teamOption = computed(() =>
    shiftOption(SHIFT_TEAM_OPTIONS, this.shift().team),
  );
}
