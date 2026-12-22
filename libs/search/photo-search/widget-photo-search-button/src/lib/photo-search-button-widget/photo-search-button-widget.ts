import { Component, signal } from '@angular/core';
import { Params } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  PhotoSearchButtonOptions,
  readPhotoSearchButtonOptions,
} from '../photo-search-button-options';

/** Looks for something with a picture of it, for when words are missing. */
@Component({
  selector: 'search-photo-search-button-widget',
  imports: [Button, Icon, MarketLink, TextPipe],
  template: `<div class="view">
    <a
      dsButton
      size="large"
      wide
      coreMarketLink="search/photo-search/search-by-photo"
      [marketLinkParams]="params"
      ><ds-icon name="camera" /> {{ label() | text }}</a
    >
    <p>{{ options.text | text }}</p>
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .view {
      display: block;
      max-inline-size: 28rem;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
      text-align: center;
    }
  `,
})
export class PhotoSearchButtonWidget {
  private readonly widget = injectWidget<PhotoSearchButtonOptions>();
  protected readonly options = readPhotoSearchButtonOptions(
    this.widget.options,
  );
  protected readonly params: Params = {};
  protected readonly label = signal(this.options.title);
}
