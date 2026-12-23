import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import { Venue } from '@marketplace/entities/venue/model';
import { HallsStore } from '@marketplace/venues/halls/data-access';
import { HallDetails, HallDetailsForm } from '@marketplace/venues/halls/ui';

/** What is worth knowing besides the plan: the other rooms, and how to get in without stairs. */
@Component({
  selector: 'venues-hall-facts',
  imports: [Alert, Button, Dialog, HallDetailsForm, Icon, TextPipe],
  template: `
    @if (venue().description; as text) {
      <p>{{ text }}</p>
    }
    @for (list of lists(); track list.name) {
      <h3>{{ list.name | text }}</h3>
      <ul>
        @for (item of list.items; track item) {
          <li><ds-icon [name]="list.icon" [size]="16" /> {{ item | text }}</li>
        }
      </ul>
    }
    @if (editable()) {
      <button
        dsButton
        type="button"
        variant="secondary"
        size="small"
        (click)="isEditing.set(true)"
      >
        <ds-icon name="edit" [size]="16" />
        {{ 'Change these words' | text }}
      </button>
      @defer (when isEditing()) {
        <ds-dialog
          [(open)]="isEditing"
          [heading]="'About this hall' | text"
          [closeLabel]="'Close' | text"
        >
          @if (saving.problem(); as problem) {
            <ds-alert tone="danger">{{ problem | text }}</ds-alert>
          }
          @if (isEditing()) {
            <venues-hall-details
              [venue]="venue()"
              [busy]="saving.isBusy()"
              (submitted)="save($event)"
            />
          }
        </ds-dialog>
      }
    }
  `,
  styleUrl: './hall-facts.scss',
})
export class HallFacts {
  readonly venue = input.required<Venue>();
  readonly editable = input(false, { transform: booleanAttribute });

  private readonly store = inject(HallsStore);
  protected readonly saving = new Attempt();
  protected readonly isEditing = signal(false);
  protected readonly lists = computed(() =>
    [
      {
        name: 'Other rooms',
        icon: 'home' as const,
        items: this.venue().rooms,
      },
      {
        name: 'Without barriers',
        icon: 'check' as const,
        items: this.venue().access,
      },
    ].filter(({ items }) => items.length),
  );

  protected async save(details: HallDetails): Promise<void> {
    const isSaved = await this.saving.run(() =>
      this.store.change(this.venue().id, details),
    );
    if (isSaved) this.isEditing.set(false);
  }
}
