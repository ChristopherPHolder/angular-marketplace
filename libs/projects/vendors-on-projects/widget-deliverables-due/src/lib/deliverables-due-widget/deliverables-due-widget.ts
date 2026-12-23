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
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractTitlePipe } from '@marketplace/entities/contract/ui';
import { VendorsOnProjectsStore } from '@marketplace/projects/vendors-on-projects/data-access';
import {
  DeliverablesDueOptions,
  readDeliverablesDueOptions,
} from '../deliverables-due-options';
import { timeUntil } from '../time-left';

/** The time until a supplier contract ends. */
@Component({
  selector: 'projects-deliverables-due-widget',
  imports: [
    ContractTitlePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './deliverables-due-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !next()))`,
  },
})
export class DeliverablesDueWidget {
  private readonly widget = injectWidget<DeliverablesDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VendorsOnProjectsStore);
  protected readonly options = readDeliverablesDueOptions(this.widget.options);
  protected readonly contracts = this.store.contracts(() => ({
    sort: 'endsAt',
    filters: { status: 'signed' },
    pageSize: 50,
  }));
  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    (this.contracts.hasValue()
      ? (this.contracts.value()?.items ?? [])
      : []
    ).find((one) => Date.parse(one.endsAt ?? '') > Date.now()),
  );
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(this.next()?.endsAt, this.now()),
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
