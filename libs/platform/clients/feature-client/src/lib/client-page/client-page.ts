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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Client,
  ClientStatus,
  clientTitle,
} from '@marketplace/entities/client/model';
import {
  ClientCard,
  ClientHighlight,
  ClientInspector,
  ClientLabel,
  ClientTitlePipe,
} from '@marketplace/entities/client/ui';
import { ClientsStore } from '@marketplace/platform/clients/data-access';
import { ClientPageFacts } from '../client-page-facts/client-page-facts';
import { ClientPageStory } from '../client-page-story/client-page-story';

/** What they have, what they use, and what they pay. */
@Component({
  selector: 'platform-client-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ClientCard,
    ClientHighlight,
    ClientInspector,
    ClientLabel,
    ClientPageFacts,
    ClientPageStory,
    ClientTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './client-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ClientPage {
  private readonly store = inject(ClientsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('platform.clients.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly client = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const client = this.client.hasValue() ? this.client.value() : undefined;
    return [
      { label: 'Client since', at: client?.signedAt },
      { label: 'Renews', at: client?.renewsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.client.hasValue() && this.permissions.can('platform.clients.manage')
      ? this.store.steps(this.client.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const client = this.client.hasValue() ? this.client.value() : undefined;
      return {
        title: client ? clientTitle(client) : 'Client',
        description: 'What they have, what they use, and what they pay.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: ClientStatus): Promise<void> {
    const client = this.client.value();
    if (!client) return;
    await this.moving.run(async () =>
      this.client.set(await this.store.move(client, status)),
    );
  }
  protected async save(changes: Partial<Client>): Promise<void> {
    const client = this.client.value();
    if (!client) return;
    await this.saving.run(async () =>
      this.client.set(await this.store.change(client.id, changes)),
    );
  }
}
