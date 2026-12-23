import { Component, inject, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import {
  HeldDecision,
  HeldDecisions,
} from '@marketplace/operations/moderation/data-access';

/** What was decided a moment ago, with a way back, and what didn't arrive. */
@Component({
  selector: 'operations-last-decision',
  imports: [Alert, Button, TextPipe],
  template: `<div role="status">
      @if (latest(); as one) {
        <p>
          <span>{{
            (one.value === 'live'
              ? '“{title}” goes live'
              : '“{title}” goes back'
            ) | text: { title: one.listing.title }
          }}</span>
          <button
            dsButton
            type="button"
            variant="secondary"
            size="small"
            (click)="takeBack()"
          >
            {{ 'Take it back' | text }}
          </button>
        </p>
      }
    </div>
    @for (one of problems(); track one.listing.id) {
      <ds-alert tone="danger">
        {{
          'Your decision about “{title}” didn’t arrive.'
            | text: { title: one.listing.title }
        }}
        <button
          dsButton
          type="button"
          variant="secondary"
          size="small"
          (click)="again(one)"
        >
          {{ 'Try again' | text }}
        </button>
      </ds-alert>
    }`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: calc(var(--space) * 2) calc(var(--space) * 3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    span {
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }
  `,
})
export class LastDecision {
  private readonly held = inject(HeldDecisions);

  /** The id of the listing that waits again. */
  readonly takenBack = output<string>();

  protected readonly latest = this.held.latest;
  protected readonly problems = this.held.problems;

  protected takeBack(): void {
    const listing = this.held.takeBack();
    if (listing) this.takenBack.emit(listing.id);
  }

  protected again({ listing, ...decision }: HeldDecision): void {
    this.held.hold(listing, decision);
  }
}
