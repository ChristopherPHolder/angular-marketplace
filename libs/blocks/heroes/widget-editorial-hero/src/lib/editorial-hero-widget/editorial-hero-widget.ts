import { Component, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EditorialHeroMagazine } from '../editorial-hero-magazine/editorial-hero-magazine';
import {
  EditorialHeroOptions,
  readEditorialHeroOptions,
} from '../editorial-hero-options';
import { EditorialHeroPortrait } from '../editorial-hero-portrait/editorial-hero-portrait';

/** The newest story of the market, told like the front of a magazine. */
@Component({
  selector: 'blocks-editorial-hero-widget',
  imports: [EditorialHeroMagazine, EditorialHeroPortrait, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="guides"
      [isEmpty]="guides.hasValue() && !guides.value().items.length"
      empty="Nothing to read yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the guides"
      like="picture"
    >
      <ng-template>
        @switch (design) {
          @case ('portrait') {
            <blocks-editorial-hero-portrait [guides]="guides.value()!.items" />
          }
          @default {
            <blocks-editorial-hero-magazine
              [options]="options"
              [guides]="guides.value()!.items"
            />
          }
        }
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class EditorialHeroWidget {
  private readonly widget = injectWidget<EditorialHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly design = this.widget.design ?? 'magazine';
  protected readonly options = readEditorialHeroOptions(this.widget.options);
  protected readonly guides = this.store.guides(() => ({
    filters: {
      status: 'published',
      ...(this.options.topic && { topic: this.options.topic }),
    },
    sort: '-publishedAt',
    pageSize: 5,
  }));
}
