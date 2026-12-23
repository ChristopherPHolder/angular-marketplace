import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanTitlePipe } from '@marketplace/entities/plan/ui';
import { ServiceCatalogStore } from '@marketplace/field-service/service-catalog/data-access';
import {
  PopularServiceOptions,
  readPopularServiceOptions,
} from '../popular-service-options';

/** A service that is on offer and what it costs. */
@Component({
  selector: 'field-service-popular-service-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    LoadingState,
    MarketLink,
    PlanTitlePipe,
    TextPipe,
  ],
  templateUrl: './popular-service-widget.html',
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
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .mark {
      display: grid;
      place-content: center;
      min-block-size: 5rem;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class PopularServiceWidget {
  private readonly widget = injectWidget<PopularServiceOptions>();
  private readonly store = inject(ServiceCatalogStore);
  protected readonly options = readPopularServiceOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    sort: '-subscribers',
    filters: { status: 'offered' },
    pageSize: 1,
  }));
}
