/** Counting down to a moment: what is left, a clock that goes on by itself, and ways to draw it. */
import { plain, spec } from '../code.mjs';

/** What is left until a moment, for everything that counts down. */
export function timeLeftParts() {
  return [
    plain(
      'TimeLeft',
      `/** What is left until something ends. Never less than nothing. */
export interface TimeLeft {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly milliseconds: number;
}

const MINUTE = 60_000;

export function timeUntil(end: string | undefined, now: number): TimeLeft {
  const milliseconds = Math.max(0, end ? Date.parse(end) - now : 0);
  const minutes = Math.floor(milliseconds / MINUTE);
  return {
    days: Math.floor(minutes / 1440),
    hours: Math.floor(minutes / 60) % 24,
    minutes: minutes % 60,
    milliseconds,
  };
}
`,
      { isPrivate: true },
    ),
    spec(
      'TimeLeft',
      `describe(timeUntil, () => {
  const now = Date.parse('2026-03-09T12:00:00Z');

  it('counts days, hours and minutes', () => {
    expect(timeUntil('2026-03-11T15:20:30Z', now)).toMatchObject({ days: 2, hours: 3, minutes: 20 });
  });

  it.each(['2026-03-08T12:00:00Z', undefined])('is over for %s', (end) => {
    expect(timeUntil(end, now)).toEqual({ days: 0, hours: 0, minutes: 0, milliseconds: 0 });
  });
});
`,
    ),
  ];
}

export const timeLeftMembers = (
  end,
) => `  private readonly now = signal(Date.now());
  protected readonly time = computed(() => timeUntil(${end}, this.now()));

  constructor() {
    const destroyed = inject(DestroyRef);
    // Only in the browser: the server has nobody to show a clock to.
    afterNextRender(() => {
      const timer = setInterval(() => this.now.set(Date.now()), 20_000);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }`;

/** As the value of an input. */
export const timeText = () =>
  `(time().days ? '{days} days and {hours} hours left' : '{hours} hours and {minutes} minutes left') | text: { days: time().days, hours: time().hours, minutes: time().minutes }`;

export const timeBoxes =
  () => `<div class="boxes" role="timer" [attr.aria-label]="${timeText()}">
  <span><b>{{ time().days | number: { minimumIntegerDigits: 2 } }}</b> {{ 'days' | text }}</span>
  <span><b>{{ time().hours | number: { minimumIntegerDigits: 2 } }}</b> {{ 'hours' | text }}</span>
  <span><b>{{ time().minutes | number: { minimumIntegerDigits: 2 } }}</b> {{ 'minutes' | text }}</span>
</div>`;
export const TIME_BOXES = `.boxes { display: flex; gap: calc(var(--space) * 3); }
.boxes span { display: grid; justify-items: center; min-inline-size: 4.5rem; padding: calc(var(--space) * 3); border-radius: var(--radius); background: var(--color-surface); box-shadow: inset 0 0 0 1px var(--color-border); font-size: 0.8125rem; }
.boxes b { font: 700 1.75rem / 1.1 var(--font-heading); font-variant-numeric: tabular-nums; }`;
