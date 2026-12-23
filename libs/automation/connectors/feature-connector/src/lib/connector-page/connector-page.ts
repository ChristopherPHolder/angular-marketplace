import { Component, computed, inject } from '@angular/core';
import { ConnectorsStore } from '@marketplace/automation/connectors/data-access';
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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SourceConnection,
  SourceConnectionStatus,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionCard,
  SourceConnectionHighlight,
  SourceConnectionInspector,
  SourceConnectionLabel,
  SourceConnectionTitlePipe,
} from '@marketplace/entities/source-connection/ui';
import { ConnectorPageFacts } from '../connector-page-facts/connector-page-facts';
import { ConnectorPageStory } from '../connector-page-story/connector-page-story';

/** What it brings in, when it last ran and what went wrong. */
@Component({
  selector: 'automation-connector-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ConnectorPageFacts,
    ConnectorPageStory,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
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
  templateUrl: './connector-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ConnectorPage {
  private readonly store = inject(ConnectorsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('automation.connectors.manage'),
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

  protected readonly steps = computed(() =>
    this.sourceConnection.hasValue() &&
    this.permissions.can('automation.connectors.manage')
      ? this.store.steps(this.sourceConnection.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const sourceConnection = this.sourceConnection.hasValue()
        ? this.sourceConnection.value()
        : undefined;
      return {
        title: sourceConnection
          ? sourceConnectionTitle(sourceConnection)
          : 'Connector',
        description: 'What it brings in, when it last ran and what went wrong.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: SourceConnectionStatus): Promise<void> {
    const sourceConnection = this.sourceConnection.value();
    if (!sourceConnection) return;
    await this.moving.run(async () =>
      this.sourceConnection.set(
        await this.store.move(sourceConnection, status),
      ),
    );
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
