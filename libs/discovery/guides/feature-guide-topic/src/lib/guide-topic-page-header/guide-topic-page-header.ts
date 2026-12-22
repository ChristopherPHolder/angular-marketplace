import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideHeader } from '@marketplace/entities/guide/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'discovery-guide-topic-page-header',
  imports: [GuideHeader, Icon, MarketLink, TextPipe],
  template: `<a class="back" coreMarketLink="discovery/guides">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'Guides and advice' | text }}
    </a>
    <div class="top">
      <entity-guide-header [guide]="guide()" />
      <div class="actions"><ng-content /></div>
    </div>`,
  styles: `
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
    /* It measures itself, so it has no width of its own to give. */
    entity-guide-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class GuideTopicPageHeader {
  readonly guide = input.required<Guide>();
}
