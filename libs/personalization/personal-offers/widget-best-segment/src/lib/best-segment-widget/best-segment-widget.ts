import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SegmentCard } from '@marketplace/entities/segment/ui';
import { PersonalOffersStore } from '@marketplace/personalization/personal-offers/data-access';
import {
  BestSegmentOptions,
  readBestSegmentOptions,
} from '../best-segment-options';

/** Audiences that answer offers best. */
@Component({
  selector: 'personalization-best-segment-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SegmentCard,
    TextPipe,
  ],
  templateUrl: './best-segment-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((segments.hasValue() && !segments.value().items.length))`,
  },
})
export class BestSegmentWidget {
  private readonly widget = injectWidget<BestSegmentOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PersonalOffersStore);
  protected readonly options = readBestSegmentOptions(this.widget.options);
  protected readonly segments = this.store.segments(() => ({
    sort: '-sizeBefore',
    pageSize: this.options.count,
  }));
}
