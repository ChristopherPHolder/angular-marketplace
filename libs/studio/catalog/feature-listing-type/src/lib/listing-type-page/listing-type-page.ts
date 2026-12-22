import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  CatalogStore,
  KindAnswers,
} from '@marketplace/studio/catalog/data-access';
import { AttributeTraits } from '@marketplace/studio/catalog/ui';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { AttributeDrawer } from '../attribute-drawer/attribute-drawer';
import { QuestionPicker } from '../question-picker/question-picker';

/** One kind of listing, and everything that is asked about it. */
@Component({
  selector: 'studio-listing-type-page',
  imports: [
    AttributeDrawer,
    AttributeTraits,
    Button,
    DraftEditor,
    DragList,
    EmptyState,
    FormField,
    Input,
    MarketLink,
    PageHeading,
    PageLayout,
    QuestionPicker,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-type-page.html',
  styleUrl: './listing-type-page.scss',
})
export class ListingTypePage {
  protected readonly editing = editSections('studio.catalog.manage', 'catalog');
  /** From the address, such as `?kindName=shoe`. */
  readonly kindName = input<string>();

  protected readonly store = inject(CatalogStore);
  private readonly texts = inject(Texts);
  protected readonly kind = this.store.kind;
  protected readonly answers = inject(KindAnswers).of(() => this.kind()?.name);
  /** The name of the question somebody changes. */
  protected readonly opened = signal<string | undefined>(undefined);
  protected readonly isAsking = signal(false);
  protected readonly attribute = computed(() =>
    this.kind()?.attributes.find(({ name }) => name === this.opened()),
  );
  protected readonly groups = computed(() => {
    const groups = this.kind()?.attributes.map(({ group }) => group) ?? [];
    return [...new Set(groups)].filter((group) => group !== undefined);
  });

  protected readonly nameHandle = ({ label }: AttributeDefinition) =>
    this.texts.text('Move {question}', { question: this.texts.text(label) });
  protected readonly namePlace = (
    { label }: AttributeDefinition,
    place: number,
    total: number,
  ) =>
    this.texts.text('{question}, {place} of {total}', {
      question: this.texts.text(label),
      place,
      total,
    });

  constructor() {
    describePage(() => ({
      title: 'Kind of listing',
      description:
        'What sellers are asked, in this order. Drag what matters most to the top: cards show the first three.',
      isPrivate: true,
    }));

    effect(() => {
      this.store.open(this.kindName());
      this.opened.set(undefined);
    });
  }

  protected rename(label: string): void {
    const kind = this.kind();
    if (kind && label.trim())
      this.store.change(kind.name, { label: label.trim() });
  }

  /** Its form opens next, because a type alone says little. */
  protected ask(question: Pick<AttributeDefinition, 'label' | 'type'>): void {
    const kind = this.kind();
    if (kind) this.opened.set(this.store.ask(kind.name, question));
  }

  protected drop(): void {
    const [kind, name] = [this.kind(), this.opened()];
    if (kind && name) this.store.drop(kind.name, name);
    this.opened.set(undefined);
  }
}
