import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Campaign } from '@marketplace/entities/campaign/model';

/** Says that something is an ad, and who paid for it. Every ad has it. */
@Component({
  selector: 'blocks-ads-ad-label',
  imports: [TextPipe],
  template: `<b>{{ 'Ad' | text }}</b>
    <span>{{
      'Paid for by {seller}' | text: { seller: campaign().advertiserName }
    }}</span>`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 1) calc(var(--space) * 2);
      color: var(--color-text-muted);
      font: 400 0.8125rem / 1.3 var(--font-body);
    }
    b {
      padding: 1px calc(var(--space) * 1.5);
      border: 1px solid currentcolor;
      border-radius: calc(var(--radius) / 2);
      font-weight: 600;
    }
  `,
})
export class AdsAdLabel {
  readonly campaign = input.required<Campaign>();
}
