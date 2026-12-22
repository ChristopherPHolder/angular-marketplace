import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import {
  SourceConnection,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-source-connection-label',
  imports: [Icon, MarketLink],
  templateUrl: './source-connection-label.html',
  styleUrl: './source-connection-label.scss',
})
export class SourceConnectionLabel {
  readonly sourceConnection = input.required<SourceConnection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    sourceConnectionTitle(this.sourceConnection()),
  );
}
