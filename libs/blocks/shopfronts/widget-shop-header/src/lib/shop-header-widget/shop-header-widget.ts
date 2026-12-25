import { Component } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ShopHeaderTopics } from '../shop-header-topics/shop-header-topics';
import { ShopHeaderLogoOnly } from '../shop-header-logo-only/shop-header-logo-only';
import {
  ShopHeaderOptions,
  readShopHeaderOptions,
} from '../shop-header-options';

/** The top of a shop: who it is and what they sell. */
@Component({
  selector: 'blocks-shop-header-widget',
  imports: [ShopHeaderLogoOnly, ShopHeaderTopics, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      @switch (design) {
        @case ('logo-only') {
          <blocks-shop-header-logo-only [topics]="options.topics" />
        }
        @default {
          <blocks-shop-header-topics [topics]="options.topics" />
        }
      }</ng-template
  ></core-widget-frame>`,
})
export class ShopHeaderWidget {
  private readonly widget = injectWidget<ShopHeaderOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'cover-photo';
  protected readonly options = readShopHeaderOptions(this.widget.options);
}
