import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CampaignCard } from '@marketplace/entities/campaign/ui';
import { JourneysOnsiteStore } from '@marketplace/personalization/journeys-onsite/data-access';
import {
  PeopleInsideOptions,
  readPeopleInsideOptions,
} from '../people-inside-options';

/** Journeys people are in now. */
@Component({
  selector: 'personalization-people-inside-widget',
  imports: [
    Arrangement,
    CampaignCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './people-inside-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((campaigns.hasValue() && !campaigns.value().items.length))`,
  },
})
export class PeopleInsideWidget {
  private readonly widget = injectWidget<PeopleInsideOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(JourneysOnsiteStore);
  protected readonly options = readPeopleInsideOptions(this.widget.options);
  protected readonly campaigns = this.store.list(() => ({
    sort: '-startsAt',
    filters: { status: 'running' },
    pageSize: this.options.count,
  }));
}
