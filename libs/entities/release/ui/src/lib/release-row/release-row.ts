import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  RELEASE_KIND_OPTIONS,
  Release,
  releaseOption,
} from '@marketplace/entities/release/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReleaseLabel } from '../release-label/release-label';
import { ReleaseTitlePipe } from '../release-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-release-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    ReleaseLabel,
    ReleaseTitlePipe,
    TextPipe,
  ],
  templateUrl: './release-row.html',
  styleUrl: './release-row.scss',
})
export class ReleaseRow {
  readonly release = input.required<Release>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    releaseOption(RELEASE_KIND_OPTIONS, this.release().kind),
  );
}
