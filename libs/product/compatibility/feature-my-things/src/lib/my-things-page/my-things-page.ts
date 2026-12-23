import { Component, computed, inject, signal } from '@angular/core';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  MyThings,
  Thing,
} from '@marketplace/product/compatibility/data-access';
import { ThingCard } from '../thing-card/thing-card';

/** What somebody owns, by kind, so that everything here can be compared with it. */
@Component({
  selector: 'product-my-things-page',
  imports: [
    Button,
    EmptyState,
    MarketLink,
    PageLayout,
    Slot,
    TextPipe,
    ThingCard,
  ],
  templateUrl: './my-things-page.html',
  styleUrl: './my-things-page.scss',
})
export class MyThingsPage {
  protected readonly things = inject(MyThings);

  protected readonly groups = computed(() =>
    Object.entries(this.things.kinds())
      .map(([kind, { label }]) => ({
        kind,
        label,
        things: this.things.all().filter((thing) => thing.kind === kind),
      }))
      .filter(({ things }) => things.length > 0),
  );
  /** Can be taken back until the next one goes. */
  protected readonly dropped = signal<
    { readonly thing: Thing; readonly name: string } | undefined
  >(undefined);

  constructor() {
    const texts = inject(Texts);
    describePage(() => ({ title: texts.text('My things') }));
  }

  protected drop({ id, name }: Thing): void {
    const thing = this.things.find(id);
    if (!thing) return;
    this.things.drop(id);
    this.dropped.set({ thing, name });
  }

  protected takeBack(thing: Thing): void {
    this.things.save(thing);
    this.dropped.set(undefined);
  }
}
