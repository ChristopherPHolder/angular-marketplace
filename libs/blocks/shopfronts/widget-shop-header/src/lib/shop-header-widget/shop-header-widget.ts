import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ShopHeaderCoverPhoto } from '../shop-header-cover-photo/shop-header-cover-photo';
import { ShopHeaderLogoOnly } from '../shop-header-logo-only/shop-header-logo-only';
import {
  ShopHeaderOptions,
  readShopHeaderOptions,
} from '../shop-header-options';
import { ShopHeaderVideo } from '../shop-header-video/shop-header-video';

/** The top of a shop: who it is and what they sell. */
@Component({
  selector: 'blocks-shop-header-widget',
  imports: [
    ShopHeaderCoverPhoto,
    ShopHeaderLogoOnly,
    ShopHeaderVideo,
    TextPipe,
  ],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @switch (design) {
      @case ('video') {
        <blocks-shop-header-video [topics]="options.topics" />
      }
      @case ('logo-only') {
        <blocks-shop-header-logo-only [topics]="options.topics" />
      }
      @default {
        <blocks-shop-header-cover-photo [topics]="options.topics" />
      }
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
})
export class ShopHeaderWidget {
  private readonly widget = injectWidget<ShopHeaderOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'cover-photo';
  protected readonly options = readShopHeaderOptions(this.widget.options);
}
