import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SeasonsStore } from '@marketplace/product/seasons/data-access';
import { MonthCalendarMonth } from '../month-calendar-month';
import {
  MonthCalendarOptions,
  readMonthCalendarOptions,
} from '../month-calendar-options';

/** In which months it is in its element. */
@Component({
  selector: 'product-month-calendar-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './month-calendar-widget.html',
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
    ol {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: minmax(0, 1fr);
      gap: 3px;
      block-size: 9rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-rows: 1fr auto;
      align-items: end;
      text-align: center;
    }
    .bar {
      border-radius: calc(var(--radius) / 2) calc(var(--radius) / 2) 0 0;
      background: var(--color-primary);
      opacity: 0.75;
    }
    [aria-current] .bar {
      opacity: 1;
    }
    [aria-current] abbr {
      font-weight: 700;
    }
    abbr {
      overflow: hidden;
      font-size: clamp(0.625rem, 2.5cqi, 0.8125rem);
      text-decoration: none;
    }
    .hidden {
      position: absolute;
      overflow: hidden;
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
    }
    .now {
      margin-block-start: calc(var(--space) * 3);
      color: inherit;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !months().length))`,
  },
})
export class MonthCalendarWidget {
  private readonly widget = injectWidget<MonthCalendarOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SeasonsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readMonthCalendarOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly months = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', level = '', text = '']): MonthCalendarMonth => ({
            name,
            level: Number(level),
            text,
          }),
        )
      : [],
  );
  /** Which of them counts today. */
  protected readonly now = computed(() => new Date().getMonth());
  protected readonly words = ['Rest', 'A little', 'Good', 'Best'] as const;
  protected readonly best = computed(() =>
    this.months()
      .filter(({ level }) => level >= 3)
      .map(({ name }) => name)
      .join(', '),
  );
}
