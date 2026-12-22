import {
  Component,
  computed,
  inject,
  linkedSignal,
  untracked,
} from '@angular/core';
import {
  AttributeFilters,
  AttributeForm,
  CardAttributes,
  Specifications,
} from '@marketplace/core/catalog/ui';
import { AttributeValues } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { Listing } from '@marketplace/entities/listing/model';
import {
  CatalogStore,
  KindAnswers,
  madeUpAnswers,
} from '@marketplace/studio/catalog/data-access';

/** A kind of listing where people meet it: the sell form, its page, a card and the filters. */
@Component({
  selector: 'studio-kind-preview-widget',
  imports: [
    AttributeFilters,
    AttributeForm,
    CardAttributes,
    EmptyState,
    Specifications,
    Tab,
    Tabs,
    TextPipe,
  ],
  templateUrl: './kind-preview-widget.html',
  styleUrl: './kind-preview-widget.scss',
})
export class KindPreviewWidget {
  private readonly store = inject(CatalogStore);
  protected readonly kind = this.store.kind;
  private readonly known = inject(KindAnswers).of(() => this.kind()?.name);
  protected readonly example = computed(() => this.known()?.example);
  /** Starts again for another kind. A change of a question keeps what was tried. */
  protected readonly answers = linkedSignal<
    { kind?: string; example?: Listing },
    AttributeValues
  >({
    source: () => ({ kind: this.kind()?.name, example: this.example() }),
    computation: ({ example }) => {
      const kind = untracked(this.kind);
      return example?.attributes ?? (kind ? madeUpAnswers(kind) : {});
    },
    equal: (one, other) => one === other,
  });
}
