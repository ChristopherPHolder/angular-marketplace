import { Component, computed, inject, signal } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PersonalisationStore } from '@marketplace/operations/personalisation/data-access';
import { LayerEditor } from '@marketplace/operations/personalisation/ui';
import {
  LayerChange,
  idFor,
} from '@marketplace/operations/personalisation/util';

/** The groups of a market, what everybody starts with, and finding one person. */
@Component({
  selector: 'operations-groups-page',
  imports: [
    Alert,
    Button,
    LayerEditor,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './groups-page.html',
  styleUrl: './groups-page.scss',
})
export class GroupsPage {
  private readonly store = inject(PersonalisationStore);
  private readonly permissions = inject(Permissions);

  protected readonly overview = this.store.overview();
  protected readonly mayChange = computed(() =>
    this.permissions.can('operations.personalisation.manage'),
  );
  protected readonly label = signal('');
  protected readonly person = signal('');
  protected readonly saving = new Attempt('We couldn’t save that. Try again.');

  protected create(event: Event): void {
    event.preventDefault();
    const label = this.label().trim();
    const id = idFor(label);
    if (!id) return;
    const known = this.overview.value()?.groups.find((one) => one.id === id);
    void this.saving.run(async () => {
      await this.store.saveGroup(id, label, known?.members ?? []);
      this.label.set('');
    });
  }

  protected remove(id: string): void {
    void this.saving.run(() => this.store.removeGroup(id));
  }

  protected change({ subject, values }: LayerChange): void {
    void this.saving.run(() => this.store.set('market', subject, values));
  }
}
