import { Component, computed, input, output } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

const LENGTHS = [
  { label: 'For a day', days: 1 },
  { label: 'For a week', days: 7 },
  { label: 'For a month', days: 30 },
] as const;

/** A break from everything but the inbox, which ends by itself. */
@Component({
  selector: 'account-pause-choice',
  imports: [Button, DatePipe, TextPipe],
  template: `
    @if (isPaused()) {
      <p role="status">
        {{ 'Quiet until' | text }}
        <strong>{{ until() | date: 'medium' }}</strong
        >.
        {{ 'Your inbox still collects everything.' | text }}
      </p>
      <button dsButton type="button" (click)="chosen.emit(undefined)">
        {{ 'Go on now' | text }}
      </button>
    } @else {
      <p>
        {{
          'On holiday, or too busy? Nothing disturbs you until then, only the safety of your account.'
            | text
        }}
      </p>
      @for (length of lengths; track length.days) {
        <button
          dsButton
          variant="secondary"
          type="button"
          (click)="pause(length.days)"
        >
          {{ length.label | text }}
        </button>
      }
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    p {
      flex: 1 0 100%;
      margin: 0 0 calc(var(--space) * 1);
      max-inline-size: 60ch;
    }
  `,
})
export class PauseChoice {
  readonly until = input<string>();
  /** The end of the break, or nothing to go on now. */
  readonly chosen = output<string | undefined>();

  protected readonly lengths = LENGTHS;
  protected readonly isPaused = computed(() => {
    const until = this.until();
    return until !== undefined && Date.parse(until) > Date.now();
  });

  protected pause(days: number): void {
    const end = new Date();
    end.setDate(end.getDate() + days);
    this.chosen.emit(end.toISOString());
  }
}
