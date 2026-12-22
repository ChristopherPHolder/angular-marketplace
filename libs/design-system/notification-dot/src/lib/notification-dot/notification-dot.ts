import { Component, booleanAttribute, computed, input } from '@angular/core';

/** Puts a dot or a number on the corner of what is inside, such as a bell icon. */
@Component({
  selector: 'ds-notification-dot',
  template: `
    <ng-content />
    @if (isShown()) {
      <!-- Starts over when the number changes, so the change catches the eye. -->
      @for (text of [text()]; track text) {
        <span
          class="dot"
          aria-hidden="true"
          [class.number]="text !== ''"
          [class.pulsing]="pulsing()"
          >{{ text }}</span
        >
      }
      <span class="label">{{ label() }}</span>
    }
  `,
  styleUrl: './notification-dot.scss',
  host: { '[class]': 'tone()' },
})
export class NotificationDot {
  /** Leave it out for a plain dot. With 0 there is no dot. */
  readonly count = input<number>();
  /** Above it, the number ends with a plus: "99+". */
  readonly max = input(99);
  /** What there is to know, for screen readers: "3 unread messages". */
  readonly label = input.required<string>();
  readonly tone = input<'danger' | 'primary' | 'success'>('danger');
  /** For a dot without a number: whether there is something to know. */
  readonly visible = input(true, { transform: booleanAttribute });
  /** Keeps moving, for what can't wait. */
  readonly pulsing = input(false, { transform: booleanAttribute });

  protected readonly isShown = computed(
    () => this.visible() && this.count() !== 0,
  );
  protected readonly text = computed(() => {
    const count = this.count();
    if (count === undefined) return '';
    return count > this.max() ? `${this.max()}+` : String(count);
  });
}
