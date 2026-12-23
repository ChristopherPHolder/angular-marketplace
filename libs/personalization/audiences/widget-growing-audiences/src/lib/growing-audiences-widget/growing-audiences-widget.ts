import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SegmentCard } from '@marketplace/entities/segment/ui';
import { AudiencesStore } from '@marketplace/personalization/audiences/data-access';
import {
  GrowingAudiencesOptions,
  readGrowingAudiencesOptions,
} from '../growing-audiences-options';

/** The largest audiences in use. */
@Component({
  selector: 'personalization-growing-audiences-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SegmentCard,
    TextPipe,
  ],
  templateUrl: './growing-audiences-widget.html',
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
export class GrowingAudiencesWidget {
  private readonly widget = injectWidget<GrowingAudiencesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AudiencesStore);
  protected readonly options = readGrowingAudiencesOptions(this.widget.options);
  protected readonly segments = this.store.list(() => ({
    sort: '-size',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
