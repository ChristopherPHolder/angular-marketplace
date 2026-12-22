import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { TrafficStore } from '@marketplace/insights/traffic/data-access';
import {
  TrafficSourcesRow,
  readTrafficSourcesRows,
} from '../read-traffic-sources';
import { TrafficSourcesPageTable } from '../traffic-sources-page-table/traffic-sources-page-table';
import { TrafficSourcesPageToolbar } from '../traffic-sources-page-toolbar/traffic-sources-page-toolbar';

/** Where your visitors come from. */
@Component({
  selector: 'insights-traffic-sources-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    ListEmpty,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
    TrafficSourcesPageTable,
    TrafficSourcesPageToolbar,
  ],
  templateUrl: './traffic-sources-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class TrafficSourcesPage {
  private readonly store = inject(TrafficStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('insights.traffic.manage'),
  );

  protected readonly kept = this.store.settings('traffic-sources');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readTrafficSourcesRows(
      this.kept.hasValue() ? this.kept.value() : undefined,
    ),
  );
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return this.rows().filter((row) =>
      Object.values(row).join(' ').toLowerCase().includes(words),
    );
  });
  protected readonly keeping = new Attempt(
    'We couldn’t keep that. Try it again.',
  );
  protected readonly lastRemoved = signal<TrafficSourcesRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Traffic sources',
      description: 'Where your visitors come from.',
      isPrivate: true,
    }));
  }

  protected async remove(id: string): Promise<void> {
    const row = this.rows().find((one) => one.id === id);
    if (await this.keep(this.rows().filter((one) => one !== row)))
      this.lastRemoved.set(row);
  }

  protected async bringBack(): Promise<void> {
    const row = this.lastRemoved();
    if (row && (await this.keep([...this.rows(), row])))
      this.lastRemoved.set(undefined);
  }

  private async keep(rows: readonly TrafficSourcesRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('traffic-sources', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
