import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { AttributeForm, ComparisonTable } from '@marketplace/core/catalog/ui';
import {
  AttributeValues,
  compareListings,
} from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import {
  CatalogStore,
  comparisonOf,
  KindAnswers,
  kindsFor,
  madeUpAnswers,
  ThingsStore,
} from '@marketplace/studio/catalog/data-access';

/** Somebody saying what they own, and a real listing held against it. */
@Component({
  selector: 'studio-thing-preview-widget',
  imports: [
    AttributeForm,
    ComparisonTable,
    EmptyState,
    FormField,
    Select,
    TextPipe,
  ],
  templateUrl: './thing-preview-widget.html',
  styleUrl: './thing-preview-widget.scss',
})
export class ThingPreviewWidget {
  private readonly store = inject(ThingsStore);
  private readonly catalog = inject(CatalogStore);
  protected readonly thing = this.store.kind;
  protected readonly wanted = signal('');
  protected readonly kinds = computed(() => {
    const thing = this.thing();
    return thing ? kindsFor(thing, this.catalog.kinds()) : [];
  });
  protected readonly kind = computed(
    () =>
      this.kinds().find(({ name }) => name === this.wanted()) ??
      this.kinds().at(0),
  );
  private readonly known = inject(KindAnswers).of(() => this.kind()?.name);
  protected readonly example = computed(() => this.known()?.example);

  /** Another thing starts again. A change of a question keeps what was tried. */
  protected readonly answers = linkedSignal<
    string | undefined,
    AttributeValues
  >({
    source: () => this.thing()?.name,
    computation: () => {
      const thing = untracked(this.thing);
      return thing ? madeUpAnswers(thing) : {};
    },
  });
  /** Only what both say. */
  protected readonly shared = computed((): ListingType => {
    const [thing, kind] = [this.thing(), this.kind()];
    const questions = thing && kind ? comparisonOf(thing, kind).questions : [];
    return {
      label: '',
      attributes: questions.map(({ attribute }) => attribute),
    };
  });
  protected readonly verdict = computed(() => {
    const rows = compareListings(this.shared(), [
      this.answers(),
      this.example()?.attributes ?? {},
    ]);
    if (!rows.length)
      return 'Nobody can tell: they have no question in common.';
    return rows.some(({ differs }) => differs) ? 'It doesn’t fit' : 'It fits';
  });
}
