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
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReleaseTitlePipe } from '@marketplace/entities/release/ui';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import {
  NextReleaseOptions,
  readNextReleaseOptions,
} from '../next-release-options';
import { timeUntil } from '../time-left';

/** When the next set of rules goes out. */
@Component({
  selector: 'rules-engine-next-release-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    ReleaseTitlePipe,
    TextPipe,
  ],
  templateUrl: './next-release-widget.html',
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
    a {
      display: inline-block;
      margin-block-start: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((releases.hasValue() && !next()))`,
  },
})
export class NextReleaseWidget {
  private readonly widget = injectWidget<NextReleaseOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RuleReleasesStore);
  protected readonly options = readNextReleaseOptions(this.widget.options);
  protected readonly releases = this.store.list(() => ({
    sort: 'plannedAt',
    filters: { status: 'planned' },
    pageSize: 50,
  }));
  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    (this.releases.hasValue() ? (this.releases.value()?.items ?? []) : []).find(
      (one) => Date.parse(one.plannedAt ?? '') > Date.now(),
    ),
  );
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(this.next()?.plannedAt, this.now()),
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
