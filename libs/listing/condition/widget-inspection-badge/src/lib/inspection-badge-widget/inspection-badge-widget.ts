import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { InspectionBadgeCard } from '../inspection-badge-card/inspection-badge-card';
import { InspectionBadgeCheck } from '../inspection-badge-check';
import { InspectionBadgeCompact } from '../inspection-badge-compact/inspection-badge-compact';
import { InspectionBadgeFull } from '../inspection-badge-full/inspection-badge-full';
import { InspectionBadgeLine } from '../inspection-badge-line/inspection-badge-line';
import {
  InspectionBadgeOptions,
  readInspectionBadgeOptions,
} from '../inspection-badge-options';
import { InspectionBadgeSeal } from '../inspection-badge-seal/inspection-badge-seal';
import { InspectionBadgeSkeleton } from '../inspection-badge-skeleton/inspection-badge-skeleton';

/** Says that somebody who knows about it has looked at it. */
@Component({
  selector: 'listing-inspection-badge-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    InspectionBadgeCard,
    InspectionBadgeCompact,
    InspectionBadgeFull,
    InspectionBadgeLine,
    InspectionBadgeSeal,
    InspectionBadgeSkeleton,
    TextPipe,
  ],
  templateUrl: './inspection-badge-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !checks().length))`,
  },
})
export class InspectionBadgeWidget {
  private readonly widget = injectWidget<InspectionBadgeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConditionStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readInspectionBadgeOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly checks = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([
            name = '',
            text = '',
            by = '',
            day = '',
          ]): InspectionBadgeCheck => ({ name, text, by, day }),
        )
      : [],
  );
}
