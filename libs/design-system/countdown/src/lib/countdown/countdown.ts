import {
  afterNextRender,
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

export interface CountdownLabels {
  readonly days: string;
  readonly hours: string;
  readonly minutes: string;
  readonly seconds: string;
}

const SECOND = 1000;
const UNITS = [
  { name: 'days', length: 86_400 * SECOND },
  { name: 'hours', length: 3600 * SECOND },
  { name: 'minutes', length: 60 * SECOND },
  { name: 'seconds', length: SECOND },
] as const;

/** The time that is left. The content takes its place when there is none. */
@Component({
  selector: 'ds-countdown',
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
  host: {
    '[attr.data-design]': 'design()',
    '[class.urgent]': 'urgent()',
  },
})
export class Countdown {
  readonly until = input.required<Date | string | number>();
  /** Written beside the numbers: "days", "hrs" or "h". */
  readonly labels = input.required<CountdownLabels>();
  /** Names the whole for screen readers: "Auction ends in". */
  readonly label = input('');
  readonly design = input<'inline' | 'boxes'>('inline');
  /** Leaves out the seconds, for something that is days away. */
  readonly hideSeconds = input(false, { transform: booleanAttribute });
  /** Changes color when fewer minutes are left. */
  readonly urgentMinutes = input(0);
  readonly finished = output<void>();

  private readonly now = signal(Date.now());
  private readonly left = computed(() =>
    Math.max(0, new Date(this.until()).getTime() - this.now()),
  );
  protected readonly over = computed(() => this.left() === 0);
  protected readonly urgent = computed(
    () => !this.over() && this.left() < this.urgentMinutes() * 60 * SECOND,
  );
  protected readonly parts = computed(() => {
    // Rounded up, so it says 1 until the very end.
    let rest = Math.ceil(this.left() / SECOND) * SECOND;
    const parts = UNITS.map(({ name, length }) => {
      const amount = Math.floor(rest / length);
      rest -= amount * length;
      return { name, amount, label: this.labels()[name] };
    }).filter(({ name }) => !(name === 'seconds' && this.hideSeconds()));
    const first = parts.findIndex(({ amount }) => amount > 0);
    return parts.slice(first < 0 ? -1 : first);
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    // Only in the browser: a timer would keep the server from finishing.
    afterNextRender(() => {
      const timer = setInterval(() => this.tick(), SECOND);
      destroyRef.onDestroy(() => clearInterval(timer));
      this.now.set(Date.now());
    });
  }

  private tick(): void {
    const wasOver = this.over();
    this.now.set(Date.now());
    if (this.over() && !wasOver) this.finished.emit();
  }
}
