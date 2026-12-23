import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

/**
 * Who looks after something that several people could do, so nobody does it
 * twice: `<core-taken-by [name]="case.handledByName" [isMine]="…" (taken)="take()" />`.
 */
@Component({
  selector: 'core-taken-by',
  imports: [Button, TextPipe],
  template: `<span>{{ says() | text: { name: name() ?? '' } }}</span>
    @if (canTake() && !isMine()) {
      <button
        dsButton
        type="button"
        size="small"
        variant="secondary"
        [loading]="busy()"
        (click)="taken.emit()"
      >
        {{ (name() ? 'Take over' : 'I’ll do it') | text }}
      </button>
    } @else if (canTake() && canGiveBack()) {
      <button
        dsButton
        type="button"
        size="small"
        variant="ghost"
        [loading]="busy()"
        (click)="givenBack.emit()"
      >
        {{ 'Give it back' | text }}
      </button>
    }`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2) calc(var(--space) * 3);
    }
  `,
})
export class TakenBy {
  /** Without one it is up to anybody. */
  readonly name = input<string>();
  readonly isMine = input(false, { transform: booleanAttribute });
  /** Not for people who only look. */
  readonly canTake = input(false, { transform: booleanAttribute });
  readonly canGiveBack = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  readonly taken = output();
  readonly givenBack = output();

  protected readonly says = computed(() => {
    if (this.isMine()) return 'You look after this.';
    return this.name()
      ? '{name} looks after this.'
      : 'Nobody looks after this yet.';
  });
}
