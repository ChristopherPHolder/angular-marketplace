import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { InspectionBadgeCheck } from '../inspection-badge-check';
import {
  InspectionBadgeOptions,
  readInspectionBadgeOptions,
} from '../inspection-badge-options';

/** Says that somebody who knows about it has looked at it. */
@Component({
  selector: 'listing-inspection-badge-widget',
  imports: [DatePipe, Icon, WidgetFrame],
  templateUrl: './inspection-badge-widget.html',
  styles: `
    :host {
      display: block;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: calc(var(--space) * 3);
    }
    ds-icon {
      color: var(--color-success);
    }
    p {
      margin: 0;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class InspectionBadgeWidget {
  private readonly widget = injectWidget<InspectionBadgeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConditionStore);
  protected readonly listingId = this.widget.context['listingId'];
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
