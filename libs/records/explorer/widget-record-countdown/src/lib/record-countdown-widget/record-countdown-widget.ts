import { Component, computed, inject } from '@angular/core';
import { TimeLeft } from '@marketplace/core/charts/ui';
import { AnyThing } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { loadRecordSource } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from '@marketplace/records/kinds/ui';
import { RecordFrame } from '@marketplace/records/parts/ui';
import {
  fieldOf,
  injectRecords,
  requestFor,
} from '@marketplace/records/parts/util';
import { RECORD_COUNTDOWN } from '../record-countdown-options';

/** Enough to find one that hasn’t started yet. */
const POOL = 50;

/** The next one that is due, and the time until then. */
@Component({
  selector: 'records-record-countdown-widget',
  imports: [Link, MarketLink, RecordFrame, TextPipe, TimeLeft],
  templateUrl: './record-countdown-widget.html',
  styles: `
    p {
      margin: 0 0 calc(var(--space) * 3);
      font-weight: 600;
    }
    a {
      display: inline-block;
      margin-block-start: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
  host: {
    // What a kind says about itself is loaded after the page has started in the browser.
    ngSkipHydration: 'true',
  },
})
export class RecordCountdownWidget {
  private readonly widget = injectWidget();
  private readonly session = inject(Session);

  protected readonly label = this.widget.label;
  protected readonly options = RECORD_COUNTDOWN.read(this.widget.options);
  protected readonly feed = injectRecords(
    () =>
      Promise.all([
        loadRecordSource(this.options.kind),
        loadRecordViews(this.options.kind),
      ]),
    () =>
      requestFor(
        { ...this.options, sort: this.options.when },
        POOL,
        this.session.user()?.id,
      ),
  );

  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() => {
    const one = this.feed
      .items()
      ?.find((one) => Date.parse(this.momentOf(one)) > Date.now());
    const kind = this.feed.views()?.kind;
    return (
      one &&
      kind && {
        id: String(one.id),
        name: kind.titleOf(one),
        at: this.momentOf(one),
      }
    );
  });

  private readonly momentOf = (one: AnyThing): string =>
    String(fieldOf(one, this.options.when) ?? '');
}
