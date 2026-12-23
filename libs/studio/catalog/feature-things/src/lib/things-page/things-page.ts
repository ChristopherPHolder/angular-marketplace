import { Component, computed, inject, signal } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  CatalogStore,
  kindsFor,
  Thing,
  ThingsStore,
} from '@marketplace/studio/catalog/data-access';
import { NewKind } from '@marketplace/studio/catalog/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';

/** Everything people can say they own, and what it is held against. */
@Component({
  selector: 'studio-things-page',
  imports: [
    Button,
    DraftEditor,
    EmptyState,
    MarketLink,
    NewKind,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './things-page.html',
  styleUrl: './things-page.scss',
})
export class ThingsPage {
  protected readonly editing = editSections('studio.catalog.manage', 'things');
  protected readonly store = inject(ThingsStore);
  private readonly catalog = inject(CatalogStore);
  private readonly navigation = inject(Navigation);
  private readonly texts = inject(Texts);
  protected readonly isAdding = signal(false);
  protected readonly like = signal('');

  protected readonly lines = computed(() =>
    this.store
      .kinds()
      .map((thing) => ({ thing, goesWith: this.sayWhat(thing) })),
  );
  /** What people own is often what others sell here, so it can start with those questions. */
  protected readonly models = computed(() => [
    ...this.store
      .kinds()
      .map(({ name, label }) => ({ value: 'thing:' + name, label })),
    ...this.catalog.kinds().map(({ name, label }) => ({
      value: 'kind:' + name,
      label: this.texts.text('{kind}, as it is sold here', {
        kind: this.texts.text(label),
      }),
    })),
  ]);

  constructor() {
    describePage(() => ({
      title: 'What people own',
      description:
        'What people here have and buy for, such as a bike or a printer. They say what theirs is like, and see what fits.',
      isPrivate: true,
    }));
  }

  protected start(like: string): void {
    this.like.set(like);
    this.isAdding.set(true);
  }

  /** Straight to its questions, because that is what comes next. */
  protected add({
    label,
    like,
  }: {
    readonly label: string;
    readonly like?: string;
  }): void {
    const [from, name] = like?.split(':') ?? [];
    const all = from === 'kind' ? this.catalog.kinds() : this.store.kinds();
    const thing = this.store.add(
      label,
      all.find((one) => one.name === name),
    );
    void this.navigation.open(`studio/catalog/thing?thingName=${thing}`);
  }

  private sayWhat(thing: Thing): string {
    if (!thing.goesWith)
      return this.texts.text('Goes with everything sold here');
    const kinds = kindsFor(thing, this.catalog.kinds()).map(({ label }) =>
      this.texts.text(label),
    );
    return kinds.length
      ? this.texts.text('Goes with {kinds}', { kinds: kinds.join(', ') })
      : this.texts.text('Goes with nothing so far');
  }
}
