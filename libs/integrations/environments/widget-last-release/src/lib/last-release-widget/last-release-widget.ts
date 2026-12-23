import { Component, inject } from '@angular/core';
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
import { RELEASE_KIND_OPTIONS } from '@marketplace/entities/release/model';
import {
  ReleaseLabel,
  ReleaseTitlePipe,
} from '@marketplace/entities/release/ui';
import { EnvironmentsStore } from '@marketplace/integrations/environments/data-access';
import {
  LastReleaseOptions,
  readLastReleaseOptions,
} from '../last-release-options';

/** What went live most recently. */
@Component({
  selector: 'integrations-last-release-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    ReleaseLabel,
    ReleaseTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './last-release-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((releases.hasValue() && !releases.value().items.length))`,
  },
})
export class LastReleaseWidget {
  private readonly widget = injectWidget<LastReleaseOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EnvironmentsStore);
  protected readonly options = readLastReleaseOptions(this.widget.options);
  protected readonly releases = this.store.list(() => ({
    sort: '-plannedAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = RELEASE_KIND_OPTIONS;
}
