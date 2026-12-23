import { Component, inject, model } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Dialog } from '@marketplace/design-system/dialog';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import { HallsStore } from '@marketplace/venues/halls/data-access';
import { HallDetails, HallDetailsForm } from '@marketplace/venues/halls/ui';

/** Asks what the hall is called, and goes on with its plan. */
@Component({
  selector: 'venues-new-hall',
  imports: [Alert, Dialog, HallDetailsForm, TextPipe],
  template: `
    <ds-dialog
      [(open)]="open"
      [heading]="'A new hall' | text"
      [closeLabel]="'Close' | text"
      size="small"
    >
      @if (making.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
      <venues-hall-details
        submitLabel="Go on with the plan"
        [busy]="making.isBusy()"
        (submitted)="make($event)"
      />
    </ds-dialog>
  `,
})
export class NewHall {
  readonly open = model(false);

  private readonly store = inject(HallsStore);
  private readonly navigation = inject(Navigation);
  protected readonly making = new Attempt();

  protected make(details: HallDetails): Promise<boolean> {
    return this.making.run(async () => {
      const { id } = await this.store.create({
        ...details,
        plan: EMPTY_HALL,
        rooms: [],
        access: [],
      });
      await this.navigation.open(`venues/halls/seating-plan-editor/${id}`);
    });
  }
}
