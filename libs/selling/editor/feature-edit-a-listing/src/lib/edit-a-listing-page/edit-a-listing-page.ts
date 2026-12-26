import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  linkedSignal,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Maps } from '@marketplace/core/maps/data-access';
import { Uploads } from '@marketplace/core/media/data-access';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  LISTING_DRAFT,
  LISTING_STATUSES,
  Listing,
} from '@marketplace/entities/listing/model';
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
  EditorPart,
  EditorValues,
  ListingDesk,
  editorValuesOf,
  previewOf,
  readinessOf,
  toListingDraft,
} from '@marketplace/selling/editor/util';
import { DevicePreview } from '@marketplace/selling/parts/ui';
import { ShippingStore } from '@marketplace/selling/shipping/data-access';
import { SaveBar } from '../save-bar/save-bar';

/** These come letter by letter, and one step back takes a whole word. */
const TYPED: readonly string[] = [
  'title',
  'description',
  'videoAddress',
  'amount',
];

/** Everything about one listing, on one page, with every step back. */
@Component({
  selector: 'selling-edit-a-listing-page',
  imports: [
    Alert,
    Badge,
    Button,
    DetailsForm,
    DevicePreview,
    ErrorMessage,
    KindForm,
    ListingLook,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PhotoBoard,
    PlaceForm,
    ReadinessList,
    SaleForm,
    SaveBar,
    Slot,
    TextPipe,
    WordsForm,
  ],
  providers: [Uploads],
  templateUrl: './edit-a-listing-page.html',
  styleUrl: './edit-a-listing-page.scss',
  host: {
    '(window:beforeunload)': 'warn($event)',
    '(keydown.control.z)': 'undo($event)',
    '(keydown.meta.z)': 'undo($event)',
  },
})
export class EditAListingPage {
  private readonly store = inject(EditorStore);
  private readonly market = inject(MarketStore);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  protected readonly id = injectRouteId();

  protected readonly found = this.store.one(this.id);
  /** What we know of it now: loaded, or as the last save left it. */
  protected readonly listing = linkedSignal<Listing | undefined>(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  protected readonly desk = new ListingDesk();
  protected readonly isLooking = signal(false);
  protected readonly work = new Attempt(
    'That wasn’t saved. Your changes are still here, so try it again.',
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
  private readonly type = computed(
    () => this.market.configuration().catalog[this.desk.values().type],
  );
  protected readonly readiness = computed(() =>
    readinessOf(this.desk.values(), this.type()),
  );
  protected readonly status = computed(() =>
    LISTING_STATUSES.find(({ value }) => value === this.listing()?.status),
  );
  protected readonly canHandIn = computed(() =>
    ['draft', 'rejected'].includes(this.listing()?.status ?? ''),
  );
  protected readonly preview = computed(() => {
    const listing = this.listing();
    return (
      listing && {
        ...listing,
        ...previewOf(this.desk.values(), {
          sellerName: listing.sellerName,
          categoryName: listing.categoryName,
          currency: listing.price.currency,
          now: listing.publishedAt,
        }),
      }
    );
  });

  private readonly layout = viewChild(PageLayout);

  constructor() {
    describePage(() => ({
      title: this.listing()?.title ?? 'Edit a listing',
      isPrivate: true,
    }));
    effect(() => {
      const listing = this.found.hasValue() ? this.found.value() : undefined;
      if (listing) untracked(() => this.desk.open(editorValuesOf(listing)));
    });
    effect(() => {
      const values = this.desk.values();
      if (!values.type) return;
      const { currency } = this.market.configuration();
      this.layout()
        ?.state.value(LISTING_DRAFT)
        .set(toListingDraft(values, { sellerId: '', currency }));
    });
  }

  protected change(changes: Partial<EditorValues>): void {
    this.desk.change(
      changes,
      Object.keys(changes).every((name) => TYPED.includes(name)),
    );
  }

  /** Leads to the part a hint is about. */
  protected show(part: EditorPart): void {
    const section = this.host.querySelector<HTMLElement>(`#part-${part}`);
    section?.scrollIntoView({ block: 'start' });
    section?.focus({ preventScroll: true });
  }

  protected save(): Promise<boolean> {
    return this.work.run(async () => {
      const listing = this.listing();
      if (!listing) return;
      const saved = this.desk.values();
      const changed = await this.store.save(listing, this.desk.before(), saved);
      this.listing.set(changed);
      this.desk.markSaved(saved);
    });
  }

  protected async handIn(): Promise<void> {
    if (this.desk.isChanged() && !(await this.save())) return;
    await this.work.run(async () => {
      const listing = this.listing();
      if (listing) this.listing.set(await this.store.handIn(listing));
    });
  }

  protected undo(event: Event): void {
    // A text field has its own steps back while somebody writes in it.
    if (
      event.target instanceof HTMLElement &&
      event.target.matches('input, textarea')
    )
      return;
    event.preventDefault();
    this.desk.undo();
  }

  protected warn(event: Event): void {
    if (this.desk.isChanged()) event.preventDefault();
  }
}
