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
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Client, clientTitle } from '@marketplace/entities/client/model';
import {
  ClientCard,
  ClientHighlight,
  ClientInspector,
  ClientLabel,
  ClientTitlePipe,
} from '@marketplace/entities/client/ui';
import { PackagesStore } from '@marketplace/platform/packages/data-access';
import { PackagePageFacts } from '../package-page-facts/package-page-facts';
import { PackagePageStory } from '../package-page-story/package-page-story';

/** What is in it, and who has it. */
@Component({
  selector: 'platform-package-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ClientCard,
    ClientHighlight,
    ClientInspector,
    ClientLabel,
    ClientTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PackagePageFacts,
    PackagePageStory,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './package-page.html',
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
export class PackagePage {
  private readonly store = inject(PackagesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('platform.packages.manage'),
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

  constructor() {
    describePage(() => {
      const client = this.client.hasValue() ? this.client.value() : undefined;
      return {
        title: client ? clientTitle(client) : 'Package',
        description: 'What is in it, and who has it.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Client>): Promise<void> {
    const client = this.client.value();
    if (!client) return;
    await this.saving.run(async () =>
      this.client.set(await this.store.change(client.id, changes)),
    );
  }
}
