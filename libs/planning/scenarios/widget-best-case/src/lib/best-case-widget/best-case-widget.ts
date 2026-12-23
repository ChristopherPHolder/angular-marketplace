import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ExperimentTitlePipe } from '@marketplace/entities/experiment/ui';
import { ScenariosStore } from '@marketplace/planning/scenarios/data-access';
import { BestCaseOptions, readBestCaseOptions } from '../best-case-options';

/** The finished scenario with the most lift. */
@Component({
  selector: 'planning-best-case-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    ExperimentTitlePipe,
    Icon,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './best-case-widget.html',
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
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .mark {
      display: grid;
      place-content: center;
      min-block-size: 5rem;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((experiments.hasValue() && !experiments.value().items.length))`,
  },
})
export class BestCaseWidget {
  private readonly widget = injectWidget<BestCaseOptions>();
  private readonly store = inject(ScenariosStore);
  protected readonly options = readBestCaseOptions(this.widget.options);
  protected readonly experiments = this.store.list(() => ({
    sort: '-lift',
    filters: { status: 'finished' },
    pageSize: 1,
  }));
}
