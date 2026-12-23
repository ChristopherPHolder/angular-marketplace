import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Banner } from '@marketplace/design-system/banner';
import { Link } from '@marketplace/design-system/link';
import {
  AnnouncementBarOptions,
  readAnnouncementBarOptions,
} from '../announcement-bar-options';

/** News the market wants everybody to see. */
@Component({
  selector: 'communication-announcement-bar-widget',
  imports: [Banner, Link, MarketLink, TextPipe],
  template: `@if (isShown()) {
    <ds-banner
      [label]="options.title | text"
      [closeLabel]="options.canClose ? ('Close' | text) : ''"
      (openChange)="isClosed.set(true)"
    >
      <strong>{{ options.title | text }}</strong> {{ options.text | text }}
      <a dsLink [coreMarketLink]="options.path">{{ options.link | text }}</a>
    </ds-banner>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    :host:empty {
      display: none;
    }
  `,
})
export class AnnouncementBarWidget {
  private readonly widget = injectWidget<AnnouncementBarOptions>();
  protected readonly options = readAnnouncementBarOptions(this.widget.options);
  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed());
}
