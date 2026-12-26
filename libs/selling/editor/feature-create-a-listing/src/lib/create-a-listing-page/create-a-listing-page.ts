import {
  Component,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Attempt } from '@marketplace/core/errors/util';
import { Maps } from '@marketplace/core/maps/data-access';
import { Uploads } from '@marketplace/core/media/data-access';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { injectRemembered } from '@marketplace/core/storage/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Step, Stepper } from '@marketplace/design-system/stepper';
import { LISTING_DRAFT, Listing } from '@marketplace/entities/listing/model';
import { EditorStore } from '@marketplace/selling/editor/data-access';
import {
  DetailsForm,
  KindForm,
  ListingLook,
  PhotoBoard,
  PlaceForm,
  ReadinessList,
  SaleForm,
  WordsForm,
} from '@marketplace/selling/editor/ui';
import {
  EMPTY_EDITOR,
  EditorPart,
  EditorValues,
  isEmptyEditor,
  previewOf,
  readEditorValues,
  readinessOf,
  toListingDraft,
} from '@marketplace/selling/editor/util';
import { DevicePreview } from '@marketplace/selling/parts/ui';
import { ShippingStore } from '@marketplace/selling/shipping/data-access';

/** The step where each part is. */
const STEP_OF: Readonly<Record<EditorPart, number>> = {
  kind: 0,
  photos: 1,
  words: 2,
  details: 2,
  price: 3,
  place: 3,
};
const LAST = 4;

const NEXT: readonly PageLink[] = [
  {
    path: 'selling/editor/drafts',
    label: 'Drafts',
    hint: 'What you started and didn’t finish yet.',
  },
  {
    path: 'selling/inventory',
    label: 'My listings',
    hint: 'See when it goes live, and how many people look at it.',
  },
];

/**
 * From nothing to a listing, one question after the other. Everything stays in
 * this browser until it is handed in, so nobody loses a photo on the train.
 */
@Component({
  selector: 'selling-create-a-listing-page',
  imports: [
    Alert,
    Button,
    DetailsForm,
    DevicePreview,
    KindForm,
    ListingLook,
    PageHeading,
    PageLayout,
    PageLinks,
    PhotoBoard,
    PlaceForm,
    ReadinessList,
    SaleForm,
    Slot,
    Step,
    Stepper,
    TextPipe,
    WordsForm,
  ],
  providers: [Uploads],
  templateUrl: './create-a-listing-page.html',
  styleUrl: './create-a-listing-page.scss',
})
export class CreateAListingPage {
  private readonly store = inject(EditorStore);
  private readonly market = inject(MarketStore);
  private readonly navigation = inject(Navigation);
  private readonly user = inject(Session).user;
  private readonly now = new Date().toISOString();

  protected readonly next = NEXT;
  protected readonly last = LAST;
  protected readonly step = signal(0);
  protected readonly values = injectRemembered(
    'selling/editor/new',
    readEditorValues,
  );
  protected readonly sent = signal<Listing | undefined>(undefined);
  protected readonly work = new Attempt(
    'That didn’t work. Everything is still here, so try it again.',
  );

  protected readonly uploads = inject(Uploads);
  protected readonly town = signal('');
  protected readonly towns = inject(Maps).places(this.town);
  private readonly allProfiles = inject(ShippingStore).profiles();
  protected readonly profiles = computed(() =>
    this.allProfiles.hasValue() ? (this.allProfiles.value() ?? []) : [],
  );
  private readonly allCategories = this.store.categories();
  protected readonly categories = computed(() =>
    this.allCategories.hasValue() ? this.allCategories.value() : [],
  );
  protected readonly type = computed(
    () => this.market.configuration().catalog[this.values().type],
  );
  protected readonly readiness = computed(() =>
    readinessOf(this.values(), this.type()),
  );
  protected readonly isEmpty = computed(() => isEmptyEditor(this.values()));
  protected readonly preview = computed(() =>
    previewOf(this.values(), {
      sellerName: this.user()?.organization ?? this.user()?.name ?? '',
      categoryName:
        this.categories().find(({ id }) => id === this.values().categoryId)
          ?.name ?? '',
      currency: this.market.configuration().currency,
      now: this.now,
    }),
  );

  private readonly layout = viewChild(PageLayout);

  constructor() {
    describePage(() => ({ title: 'Sell something', isPrivate: true }));
    // Such as what it costs to sell this, or what others got for theirs.
    effect(() => {
      const values = this.values();
      this.layout()
        ?.state.value(LISTING_DRAFT)
        .set(
          values.type
            ? toListingDraft(values, {
                sellerId: '',
                currency: this.market.configuration().currency,
              })
            : undefined,
        );
    });
  }

  protected change(changes: Partial<EditorValues>): void {
    this.values.set({ ...this.values(), ...changes });
  }

  protected goTo(part: EditorPart): void {
    this.step.set(STEP_OF[part]);
  }

  protected again(): void {
    this.sent.set(undefined);
  }

  protected startOver(): void {
    this.values.set(EMPTY_EDITOR);
    this.step.set(0);
  }

  protected async publish(): Promise<void> {
    await this.work.run(async () => {
      this.sent.set(await this.store.publish(this.values()));
      this.startOver();
    });
  }

  protected async keep(): Promise<void> {
    await this.work.run(async () => {
      const { id } = await this.store.keep(this.values());
      this.startOver();
      await this.navigation.open(`selling/editor/edit-a-listing/${id}`);
    });
  }
}
