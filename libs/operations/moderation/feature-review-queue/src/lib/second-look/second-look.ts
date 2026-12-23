import { Component, computed, inject, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';
import { ReviewDesk } from '@marketplace/operations/moderation/data-access';

/** Not sure? Somebody else decides, and reads what this person wonders about. */
@Component({
  selector: 'operations-second-look',
  imports: [Alert, Button, FormField, TextPipe, Textarea],
  template: `@if (asked(); as one) {
      <ds-alert
        [heading]="
          (one.isMine
            ? 'You asked for a second look'
            : '{name} isn’t sure about this one'
          ) | text: { name: one.askedByName }
        "
      >
        <p>{{ one.question }}</p>
        @if (one.isMine) {
          <button
            dsButton
            type="button"
            variant="secondary"
            size="small"
            [loading]="sending.isBusy()"
            (click)="takeBack()"
          >
            {{ 'I can decide after all' | text }}
          </button>
        }
      </ds-alert>
    } @else if (canAsk()) {
      @if (isAsking()) {
        <form (submit)="ask($event)">
          <ds-form-field [label]="'What aren’t you sure about?' | text">
            <textarea
              dsTextarea
              rows="2"
              required
              maxlength="1000"
              [(value)]="question"
            ></textarea>
          </ds-form-field>
          <div class="buttons">
            <button
              dsButton
              size="small"
              [disabled]="!question().trim()"
              [loading]="sending.isBusy()"
            >
              {{ 'Leave it to somebody else' | text }}
            </button>
            <button
              dsButton
              type="button"
              variant="ghost"
              size="small"
              (click)="isAsking.set(false)"
            >
              {{ 'Back' | text }}
            </button>
          </div>
        </form>
      } @else {
        <button
          dsButton
          type="button"
          variant="ghost"
          size="small"
          (click)="isAsking.set(true)"
        >
          {{ 'Ask for a second look' | text }}
        </button>
      }
    }
    @if (sending.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }`,
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    p {
      margin: 0 0 calc(var(--space) * 2);
      overflow-wrap: anywhere;
    }
  `,
})
export class SecondLook {
  private readonly desk = inject(ReviewDesk);

  readonly listingId = input.required<string>();
  readonly canAsk = input(false);

  protected readonly asked = computed(() =>
    this.desk
      .desk()
      .secondLooks.find(({ listingId }) => listingId === this.listingId()),
  );
  protected readonly isAsking = signal(false);
  protected readonly question = signal('');
  protected readonly sending = new Attempt();

  protected async ask(event: Event): Promise<void> {
    event.preventDefault();
    const question = this.question().trim();
    if (!question) return;
    const isSent = await this.sending.run(() =>
      this.desk.ask(this.listingId(), question),
    );
    if (!isSent) return;
    this.isAsking.set(false);
    this.question.set('');
  }

  protected takeBack(): Promise<boolean> {
    return this.sending.run(() => this.desk.takeBack(this.listingId()));
  }
}
