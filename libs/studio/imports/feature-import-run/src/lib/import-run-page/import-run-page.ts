import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SourceConnection,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionCard,
  SourceConnectionHighlight,
  SourceConnectionInspector,
  SourceConnectionLabel,
  SourceConnectionTitlePipe,
} from '@marketplace/entities/source-connection/ui';
import { ImportsStore } from '@marketplace/studio/imports/data-access';
import { ImportRunPageFacts } from '../import-run-page-facts/import-run-page-facts';
import { ImportRunPageStory } from '../import-run-page-story/import-run-page-story';

/** Line by line, with what went wrong. */
@Component({
  selector: 'studio-import-run-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    ImportRunPageFacts,
    ImportRunPageStory,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    SourceConnectionCard,
    SourceConnectionHighlight,
    SourceConnectionInspector,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './import-run-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ImportRunPage {
  private readonly store = inject(ImportsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('studio.imports.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly sourceConnection = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const sourceConnection = this.sourceConnection.hasValue()
        ? this.sourceConnection.value()
        : undefined;
      return {
        title: sourceConnection
          ? sourceConnectionTitle(sourceConnection)
          : 'Import run',
        description: 'Line by line, with what went wrong.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<SourceConnection>): Promise<void> {
    const sourceConnection = this.sourceConnection.value();
    if (!sourceConnection) return;
    await this.saving.run(async () =>
      this.sourceConnection.set(
        await this.store.change(sourceConnection.id, changes),
      ),
    );
  }
}
