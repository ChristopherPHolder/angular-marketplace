import { Component, computed, inject, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import {
  VenueEvent,
  VenueEventStatus,
  nextVenueEventStatuses,
  venueEventProblem,
} from '@marketplace/entities/venue-event/model';
import { EventsStore } from '@marketplace/venues/events/data-access';

const VERBS: Readonly<Record<VenueEventStatus, string>> = {
  draft: 'Back to a draft',
  announced: 'Announce it',
  'on-sale': 'Sell tickets',
  paused: 'Stop selling for now',
  over: 'It is over',
  cancelled: 'Call it off',
};

/** Moves an event on, from the first announcement to the last guest. */
@Component({
  selector: 'venues-event-status',
  imports: [Alert, Button, Dialog, NumberPipe, TextPipe],
  template: `
    @for (step of steps(); track step.status) {
      <button
        dsButton
        type="button"
        [variant]="
          step.status === 'cancelled'
            ? 'ghost'
            : $first
              ? 'primary'
              : 'secondary'
        "
        [disabled]="!!step.problem || changing.isBusy()"
        (click)="press(step.status)"
      >
        {{ step.verb | text }}
      </button>
      @if (step.problem) {
        <small>{{ step.problem | text }}</small>
      }
    }
    @if (changing.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }
    <ds-dialog
      [(open)]="isAsking"
      [heading]="'Call this event off?' | text"
      [closeLabel]="'Close' | text"
      size="small"
    >
      <p>
        {{
          'Tickets sold so far: {count}. This can’t be taken back.'
            | text: { count: (event().sold | number) }
        }}
      </p>
      <button
        slot="actions"
        dsButton
        type="button"
        variant="ghost"
        (click)="isAsking.set(false)"
      >
        {{ 'Keep it' | text }}
      </button>
      <button
        slot="actions"
        dsButton
        type="button"
        variant="danger"
        (click)="change('cancelled')"
      >
        {{ 'Call it off' | text }}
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
export class EventStatus {
  readonly event = input.required<VenueEvent>();

  private readonly store = inject(EventsStore);
  protected readonly changing = new Attempt();
  protected readonly isAsking = signal(false);
  protected readonly steps = computed(() => {
    const event = this.event();
    const hasBegun = Date.parse(event.startsAt) < Date.now();
    return (
      nextVenueEventStatuses(event)
        // Nobody closes an evening that is still to come.
        .filter((status) => status !== 'over' || hasBegun)
        .map((status) => ({
          status,
          verb: VERBS[status],
          problem: venueEventProblem({ ...event, status }),
        }))
    );
  });

  protected press(status: VenueEventStatus): void {
    if (status === 'cancelled') this.isAsking.set(true);
    else void this.change(status);
  }

  protected change(status: VenueEventStatus): Promise<boolean> {
    this.isAsking.set(false);
    return this.changing.run(() =>
      this.store.change(this.event().id, { status }),
    );
  }
}
