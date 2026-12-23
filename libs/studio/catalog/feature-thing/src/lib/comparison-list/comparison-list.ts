import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Comparison } from '@marketplace/studio/catalog/data-access';

/** What each kind of listing and a thing both say. Without anything, nobody can know what fits. */
@Component({
  selector: 'studio-comparison-list',
  imports: [Icon, MarketLink, TextPipe],
  templateUrl: './comparison-list.html',
  styleUrl: './comparison-list.scss',
})
export class ComparisonList {
  readonly comparisons = input.required<readonly Comparison[]>();
}
