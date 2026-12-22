import { Component, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { EditorialHeroIndex } from '../editorial-hero-index/editorial-hero-index';
import { EditorialHeroMagazine } from '../editorial-hero-magazine/editorial-hero-magazine';
import {
  EditorialHeroOptions,
  readEditorialHeroOptions,
} from '../editorial-hero-options';
import { EditorialHeroPortrait } from '../editorial-hero-portrait/editorial-hero-portrait';
import { EditorialHeroQuote } from '../editorial-hero-quote/editorial-hero-quote';
import { EditorialHeroSkeleton } from '../editorial-hero-skeleton/editorial-hero-skeleton';

/** The newest story of the market, told like the front of a magazine. */
@Component({
  selector: 'blocks-editorial-hero-widget',
  imports: [
    EditorialHeroIndex,
    EditorialHeroMagazine,
    EditorialHeroPortrait,
    EditorialHeroQuote,
    EditorialHeroSkeleton,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './editorial-hero-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((guides.hasValue() && !guides.value().items.length))`,
  },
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
