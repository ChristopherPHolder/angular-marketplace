import { Component, computed, inject, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Venue, venueProblem } from '@marketplace/entities/venue/model';
import { HallsStore } from '@marketplace/venues/halls/data-access';

/** Opens a hall for events, or closes it. Says first what stands in the way. */
@Component({
  selector: 'venues-hall-status',
  imports: [Alert, Button, Dialog, NumberPipe, TextPipe],
  template: `
    <button
      dsButton
      type="button"
      variant="secondary"
      [disabled]="!!problem()"
      [loading]="changing.isBusy()"
      (click)="press()"
    >
      {{ (isOpen() ? 'Close it' : 'Open it for events') | text }}
    </button>
    @if (problem(); as problem) {
      <small>{{ problem | text }}</small>
    }
    @if (changing.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }
    <ds-dialog
      [(open)]="isAsking"
      [heading]="'Close this hall?' | text"
      [closeLabel]="'Close' | text"
      size="small"
    >
      <p>
        {{
          'Events are still to come here: {count}. They stay, but nobody can plan new ones.'
            | text: { count: (events() | number) }
        }}
      </p>
      <button
        slot="actions"
        dsButton
        type="button"
        variant="ghost"
        (click)="isAsking.set(false)"
      >
        {{ 'Leave it open' | text }}
      </button>
      <button slot="actions" dsButton type="button" (click)="change()">
        {{ 'Close it' | text }}
      </button>
    </ds-dialog>
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 2);
    }

    small {
      color: var(--color-text-muted);
    }
  `,
})
export class HallStatus {
  readonly venue = input.required<Venue>();
  /** How many are still to come. */
  readonly events = input(0);

  private readonly store = inject(HallsStore);
  protected readonly changing = new Attempt();
  protected readonly isAsking = signal(false);
  protected readonly isOpen = computed(() => this.venue().status === 'open');
  protected readonly problem = computed(() =>
    this.isOpen()
      ? undefined
      : venueProblem({ plan: this.venue().plan, status: 'open' }),
  );

  protected press(): void {
    if (this.isOpen() && this.events()) this.isAsking.set(true);
    else void this.change();
  }

  protected change(): Promise<boolean> {
    this.isAsking.set(false);
    return this.changing.run(() =>
      this.store.change(this.venue().id, {
        status: this.isOpen() ? 'closed' : 'open',
      }),
    );
  }
}
