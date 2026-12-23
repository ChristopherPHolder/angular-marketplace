import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SEGMENT_MATCH_OPTIONS } from '@marketplace/entities/segment/model';
import {
  SegmentLabel,
  SegmentTitlePipe,
} from '@marketplace/entities/segment/ui';
import { AudiencesStore } from '@marketplace/personalization/audiences/data-access';
import {
  EmptyAudiencesOptions,
  readEmptyAudiencesOptions,
} from '../empty-audiences-options';

/** Audiences nobody falls into. */
@Component({
  selector: 'personalization-empty-audiences-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    SegmentLabel,
    SegmentTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './empty-audiences-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((segments.hasValue() && !segments.value().items.length))`,
  },
})
export class EmptyAudiencesWidget {
  private readonly widget = injectWidget<EmptyAudiencesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AudiencesStore);
  protected readonly options = readEmptyAudiencesOptions(this.widget.options);
  protected readonly segments = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.segments.hasValue()
      ? (this.segments.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ size }) => !size);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly matchOptions = SEGMENT_MATCH_OPTIONS;
}
