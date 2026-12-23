import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PersonalisationStore } from '@marketplace/operations/personalisation/data-access';
import { LayerEditor } from '@marketplace/operations/personalisation/ui';
import {
  LayerChange,
  namesFrom,
} from '@marketplace/operations/personalisation/util';

/** Who is in one group, and what they get. */
@Component({
  selector: 'operations-group-page',
  imports: [
    Alert,
    Button,
    LayerEditor,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './group-page.html',
})
export class GroupPage {
  /** From the address. */
  readonly id = input.required<string>();

  private readonly store = inject(PersonalisationStore);
  private readonly permissions = inject(Permissions);

  protected readonly overview = this.store.overview();
  protected readonly group = computed(() =>
    this.overview.hasValue()
      ? this.overview.value()?.groups.find((one) => one.id === this.id())
      : undefined,
  );
  protected readonly members = linkedSignal(
    () => this.group()?.members.join('\n') ?? '',
  );
  protected readonly mayChange = computed(() =>
    this.permissions.can('operations.personalisation.manage'),
  );
  protected readonly saving = new Attempt('We couldn’t save that. Try again.');

  protected saveMembers(event: Event): void {
    event.preventDefault();
    const group = this.group();
    if (!group) return;
    void this.saving.run(() =>
      this.store.saveGroup(group.id, group.label, namesFrom(this.members())),
    );
  }

  protected change({ subject, values }: LayerChange): void {
    void this.saving.run(() =>
      this.store.set(`group:${this.id()}`, subject, values),
    );
  }
}
