import { Component } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import { BrandWallCards } from '../brand-wall-cards/brand-wall-cards';
import { BrandWallLogos } from '../brand-wall-logos/brand-wall-logos';
import { BrandWallOptions, readBrandWallOptions } from '../brand-wall-options';

/**
 * The brands or partners of a market. A name without a picture is set in type.
 */
@Component({
  selector: 'blocks-brand-wall-widget',
  imports: [BrandWallCards, BrandWallLogos],
  template: `@switch (design) {
    @case ('cards') {
      <blocks-brand-wall-cards [options]="options" />
    }
    @default {
      <blocks-brand-wall-logos [options]="options" />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class BrandWallWidget {
  private readonly widget = injectWidget<BrandWallOptions>();
  protected readonly design = this.widget.design ?? 'logos';
  protected readonly options = readBrandWallOptions(this.widget.options);
}
