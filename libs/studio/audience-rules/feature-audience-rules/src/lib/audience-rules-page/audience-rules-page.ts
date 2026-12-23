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
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AudienceRulesStore } from '@marketplace/studio/audience-rules/data-access';
import { AudienceRulesPageTable } from '../audience-rules-page-table/audience-rules-page-table';
import {
  AudienceRulesRow,
  readAudienceRulesRows,
} from '../read-audience-rules';

/** Groups you can show something else to. */
@Component({
  selector: 'studio-audience-rules-page',
  imports: [
    Alert,
    AudienceRulesPageTable,
    Button,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './audience-rules-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class AudienceRulesPage {
  private readonly store = inject(AudienceRulesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.audience-rules.manage'),
  );

  protected readonly kept = this.store.settings('audience-rules');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readAudienceRulesRows(this.kept.hasValue() ? this.kept.value() : undefined),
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
  protected readonly lastRemoved = signal<AudienceRulesRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Audience rules',
      description: 'Groups you can show something else to.',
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

  private async keep(rows: readonly AudienceRulesRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('audience-rules', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
