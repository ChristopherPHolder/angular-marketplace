import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { timeUntil } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';

/** The days, hours and minutes until something starts or ends. It goes on by itself. */
@Component({
  selector: 'core-time-left',
  imports: [NumberPipe, TextPipe],
  template: `
    @for (part of parts(); track part.label) {
      <span
        ><b>{{ part.value | number: { minimumIntegerDigits: 2 } }}</b>
        {{ part.label | text }}</span
      >
    }
  `,
  styleUrl: './time-left.scss',
  host: {
    role: 'timer',
    '[attr.aria-label]': 'label()',
  },
})
export class TimeLeft {
  readonly until = input.required<string | undefined>();

  private readonly texts = inject(Texts);
  private readonly now = signal(Date.now());
  protected readonly time = computed(() => timeUntil(this.until(), this.now()));
  protected readonly parts = computed(() => {
    const { days, hours, minutes } = this.time();
    return [
      { label: 'days', value: days },
      { label: 'hours', value: hours },
      { label: 'minutes', value: minutes },
    ];
  });

  protected readonly label = computed(() => {
    const { days, hours, minutes } = this.time();
    return days
      ? this.texts.text('{days} days and {hours} hours left', { days, hours })
      : this.texts.text('{hours} hours and {minutes} minutes left', {
          hours,
          minutes,
        });
  });

  constructor() {
    const destroyed = inject(DestroyRef);
    // Only in the browser: the server has nobody to show a clock to.
    afterNextRender(() => {
      const timer = setInterval(() => this.now.set(Date.now()), 20_000);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }
}
