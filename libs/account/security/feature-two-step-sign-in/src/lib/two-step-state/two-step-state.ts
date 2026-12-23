import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';

/** Fewer than this, and somebody should get new ones. */
const FEW = 3;

/** It is on: how many ways in are left without the phone, and how to turn it off. */
@Component({
  selector: 'account-two-step-state',
  imports: [Badge, Button, Dialog, TextPipe],
  template: `<ds-badge tone="success" dot>{{ 'It’s on' | text }}</ds-badge>
    <p>
      {{
        (codesLeft() === 1
          ? 'You have one recovery code left.'
          : 'You have {count} recovery codes left.'
        ) | text: { count: codesLeft() }
      }}
      @if (isShort()) {
        {{ 'Get new ones before you need them.' | text }}
      }
    </p>
    <div class="buttons">
      <button
        dsButton
        type="button"
        [variant]="isShort() ? 'primary' : 'secondary'"
        [loading]="busy()"
        (click)="renewed.emit()"
      >
        {{ 'Get new recovery codes' | text }}
      </button>
      <button
        dsButton
        variant="ghost"
        type="button"
        [disabled]="busy()"
        (click)="isAsking.set(true)"
      >
        {{ 'Turn it off' | text }}
      </button>
    </div>
    <ds-dialog
      size="small"
      [(open)]="isAsking"
      [heading]="'Turn off two-step sign-in?' | text"
      [closeLabel]="'Close' | text"
    >
      {{
        'Your password alone is enough then, for you and for whoever finds it out.'
          | text
      }}
      <button
        slot="actions"
        dsButton
        variant="secondary"
        type="button"
        (click)="isAsking.set(false)"
      >
        {{ 'Keep it on' | text }}
      </button>
      <button
        slot="actions"
        dsButton
        variant="danger"
        type="button"
        (click)="turnOff()"
      >
        {{ 'Turn it off now' | text }}
      </button>
    </ds-dialog>`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }
    p {
      margin: 0;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3);
    }
  `,
})
export class TwoStepState {
  readonly codesLeft = input.required<number>();
  readonly busy = input(false, { transform: booleanAttribute });

  /** New recovery codes, please. The old ones stop working. */
  readonly renewed = output<void>();
  readonly turnedOff = output<void>();

  protected readonly isAsking = signal(false);
  protected readonly isShort = computed(() => this.codesLeft() < FEW);

  protected turnOff(): void {
    this.isAsking.set(false);
    this.turnedOff.emit();
  }
}
