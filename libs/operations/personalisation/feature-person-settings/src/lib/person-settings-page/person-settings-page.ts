import { Component, computed, inject, input } from '@angular/core';
import { resolveSubject } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PersonalisationStore } from '@marketplace/operations/personalisation/data-access';
import { LayerEditor } from '@marketplace/operations/personalisation/ui';
import { LayerChange } from '@marketplace/operations/personalisation/util';

/** What one person gets, which layer it comes from, and changing their own. */
@Component({
  selector: 'operations-person-settings-page',
  imports: [
    Alert,
    LayerEditor,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './person-settings-page.html',
})
export class PersonSettingsPage {
  /** From the address. */
  readonly id = input.required<string>();

  private readonly store = inject(PersonalisationStore);
  private readonly permissions = inject(Permissions);

  protected readonly layers = this.store.layersOf(() => this.id());
  protected readonly effective = computed(() => {
    const layers = this.layers.hasValue() ? this.layers.value() : undefined;
    if (!layers) return [];
    const subjects = new Set(
      [
        layers.market,
        ...layers.groups.map((one) => one.values),
        layers.person,
      ].flatMap((values) => Object.keys(values)),
    );
    return [...subjects].sort().map((subject) => {
      const { values, from } = resolveSubject(layers, subject);
      return {
        subject,
        entries: Object.entries(values).map(([name, value]) => ({
          name,
          value: JSON.stringify(value),
          from: from[name],
        })),
      };
    });
  });
  protected readonly mayChange = computed(() =>
    this.permissions.can('operations.personalisation.manage'),
  );
  protected readonly saving = new Attempt('We couldn’t save that. Try again.');

  protected change({ subject, values }: LayerChange): void {
    void this.saving.run(() =>
      this.store.set(`person:${this.id()}`, subject, values),
    );
  }
}
