import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShiftTitlePipe } from '@marketplace/entities/shift/ui';
import { TodayStore } from '@marketplace/staff/today/data-access';
import {
  MyNextShiftOptions,
  readMyNextShiftOptions,
} from '../my-next-shift-options';
import { timeUntil } from '../time-left';

/** When somebody’s next shift starts. */
@Component({
  selector: 'staff-my-next-shift-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    ShiftTitlePipe,
    TextPipe,
  ],
  templateUrl: './my-next-shift-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .boxes {
      display: flex;
      gap: calc(var(--space) * 3);
    }
    .boxes span {
      display: grid;
      justify-items: center;
      min-inline-size: 4.5rem;
      padding: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: inset 0 0 0 1px var(--color-border);
      font-size: 0.8125rem;
    }
    .boxes b {
      font: 700 1.75rem / 1.1 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
    .name {
      margin: 0 0 calc(var(--space) * 3);
      font-weight: 600;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((shifts.hasValue() && !next()))`,
  },
})
export class MyNextShiftWidget {
  private readonly widget = injectWidget<MyNextShiftOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  private readonly session = inject(Session);
  protected readonly options = readMyNextShiftOptions(this.widget.options);
  protected readonly shifts = this.store.list(() => ({
    sort: 'startsAt',
    filters: { userId: this.session.user()?.id ?? '' },
    pageSize: 50,
  }));
  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    (this.shifts.hasValue() ? (this.shifts.value()?.items ?? []) : []).find(
      (one) => Date.parse(one.startsAt ?? '') > Date.now(),
    ),
  );
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(this.next()?.startsAt, this.now()),
  );

  constructor() {
    const destroyed = inject(DestroyRef);
    // Only in the browser: the server has nobody to show a clock to.
    afterNextRender(() => {
      const timer = setInterval(() => this.now.set(Date.now()), 20_000);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }
}
