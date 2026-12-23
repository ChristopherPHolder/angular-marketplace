import { Component, inject } from '@angular/core';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CampaignStatusOptions,
  readCampaignStatusOptions,
} from '../campaign-status-options';
import { CampaignStatusView } from '../campaign-status-view/campaign-status-view';

/** The newest campaign, from draft to its end. */
@Component({
  selector: 'advertising-campaign-status-widget',
  imports: [
    CampaignStatusView,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  template: `@if (campaigns.hasValue()) {
      @if (!campaigns.value().items.length) {
        <ds-empty-state
          [heading]="'You have no campaign yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <advertising-campaign-status-view [one]="campaigns.value().items[0]" />
      }
    } @else if (campaigns.error()) {
      <core-error-message
        message="We couldn’t load the campaigns"
        (retry)="campaigns.reload()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
    }`,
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
export class CampaignStatusWidget {
  private readonly widget = injectWidget<CampaignStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CampaignsStore);
  protected readonly options = readCampaignStatusOptions(this.widget.options);
  protected readonly campaigns = this.store.list(() => ({
    sort: '-startsAt',
    pageSize: 1,
  }));
}
