import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { AnyThing } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { loadRecordSource } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from '@marketplace/records/kinds/ui';
import { RecordFrame } from '@marketplace/records/parts/ui';
import {
  fieldOf,
  injectRecords,
  isAboutMoney,
  numberIn,
  requestFor,
} from '@marketplace/records/parts/util';
import { RECORD_PROGRESS } from '../record-progress-options';

/** Enough to say how far it is, without loading all there are. */
const SAMPLE = 100;
const DAY = 86_400_000;

/** The first and the last one included. */
const daysBetween = (from: unknown, until: unknown): number =>
  Math.round((Date.parse(String(until)) - Date.parse(String(from))) / DAY) + 1;

/**
 * How far something is: what counts so far against what it takes, such as the
 * steps of a training that are done, or what is left of a budget.
 */
@Component({
  selector: 'records-record-progress-widget',
  imports: [Goal, RecordFrame, TextPipe],
  templateUrl: './record-progress-widget.html',
  host: {
    // What a kind says about itself is loaded after the page has started in the browser.
    ngSkipHydration: 'true',
  },
})
export class RecordProgressWidget {
  private readonly widget = injectWidget();
  private readonly session = inject(Session);

  protected readonly label = this.widget.label;
  protected readonly options = RECORD_PROGRESS.read(this.widget.options);
  protected readonly feed = injectRecords(
    () =>
      Promise.all([
        loadRecordSource(this.options.kind),
        loadRecordViews(this.options.kind),
      ]),
    () => requestFor(this.options, SAMPLE, this.session.user()?.id),
  );
  private readonly all = computed(() => this.feed.items() ?? []);

  protected readonly value = computed(() => {
    const { done } = this.options;
    return this.all()
      .filter(({ status }) => !done || status === done)
      .reduce((total, one) => total + this.amountOf(one), 0);
  });
  protected readonly target = computed(() => {
    const { target, whole } = this.options;
    if (target) return target;
    return whole
      ? this.all().reduce((total, one) => total + numberIn(one, whole), 0)
      : this.all().length;
  });
  protected readonly unit = computed(() =>
    isAboutMoney(this.all(), this.options.sum) ? 'money' : '',
  );

  private amountOf(one: AnyThing): number {
    const { sum, from, until } = this.options;
    if (from && until)
      return daysBetween(fieldOf(one, from), fieldOf(one, until));
    return sum ? numberIn(one, sum) : 1;
  }
}
