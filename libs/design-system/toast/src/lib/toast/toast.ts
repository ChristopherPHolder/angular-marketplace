import {
  Component,
  DOCUMENT,
  DestroyRef,
  afterRenderEffect,
  inject,
  input,
  numberAttribute,
  output,
  signal,
} from '@angular/core';

/** A short message about something that just happened. Show it in a `ds-toast-region`. */
@Component({
  selector: 'ds-toast',
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
  host: {
    // Problems interrupt what is being read; the region reads out the rest.
    '[attr.role]': 'tone() === "danger" ? "alert" : null',
    '[class]': 'tone()',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
    '(keydown.escape)': 'dismissed.emit()',
  },
})
export class Toast {
  readonly tone = input<'neutral' | 'success' | 'warning' | 'danger'>(
    'neutral',
  );
  readonly dismissLabel = input.required<string>();
  /**
   * Milliseconds before it goes by itself, not counting the time someone is at it.
   * `0` keeps it, which is right for anything with an action.
   */
  readonly duration = input(0, { transform: numberAttribute });
  /** It is time to remove it, because of the time, the button or Escape. */
  readonly dismissed = output<void>();

  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  /** Somebody looks at another tab. */
  private readonly away = signal(false);

  private timeShown = 0;

  constructor() {
    const document = inject(DOCUMENT);
    const look = () => this.away.set(document.hidden);
    document.addEventListener('visibilitychange', look);
    inject(DestroyRef).onDestroy(() =>
      document.removeEventListener('visibilitychange', look),
    );
    afterRenderEffect((onCleanup) => {
      const duration = this.duration();
      if (!duration || this.hovered() || this.focused() || this.away()) return;
      const since = Date.now();
      const timer = setTimeout(
        () => this.dismissed.emit(),
        duration - this.timeShown,
      );
      onCleanup(() => {
        clearTimeout(timer);
        this.timeShown += Date.now() - since;
      });
    });
  }
}
