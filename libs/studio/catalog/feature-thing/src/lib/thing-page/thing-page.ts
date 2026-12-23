import { Component, computed, effect, inject, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  asOwned,
  CatalogStore,
  ThingsStore,
  toKnown,
} from '@marketplace/studio/catalog/data-access';
import { QuestionEditor } from '@marketplace/studio/catalog/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { ComparisonList } from '../comparison-list/comparison-list';
import { GoesWith } from '../goes-with/goes-with';

/** One kind of thing people own: its questions, and the kinds of listing it goes with. */
@Component({
  selector: 'studio-thing-page',
  imports: [
    ComparisonList,
    DraftEditor,
    EmptyState,
    FormField,
    GoesWith,
    Input,
    MarketLink,
    PageHeading,
    PageLayout,
    QuestionEditor,
    Slot,
    TextPipe,
  ],
  templateUrl: './thing-page.html',
})
export class ThingPage {
  protected readonly editing = editSections('studio.catalog.manage', 'things');
  /** From the address, such as `?thingName=bike`. */
  readonly thingName = input<string>();

  protected readonly store = inject(ThingsStore);
  protected readonly catalog = inject(CatalogStore);
  protected readonly thing = this.store.kind;
  /** Only what the listings it goes with ask, and what people say about other things. */
  protected readonly known = computed(() => toKnown(this.store.uses()));

  constructor() {
    describePage(() => ({
      title: 'Something people own',
      description:
        'What people say about theirs, and what it is held against. A listing fits when both say the same.',
      isPrivate: true,
    }));

    effect(() => this.store.open(this.thingName()));
  }

  protected rename(label: string): void {
    const thing = this.thing();
    if (thing && label.trim())
      this.store.change(thing.name, { label: label.trim() });
  }

  /** A question taken from a listing comes without what only listings need. */
  protected ask(
    thing: string,
    attributes: readonly AttributeDefinition[],
  ): void {
    const before = new Set(this.thing()?.attributes.map(({ name }) => name));
    this.store.change(thing, {
      attributes: attributes.map((one) =>
        before.has(one.name) ? one : asOwned(one),
      ),
    });
  }
}
