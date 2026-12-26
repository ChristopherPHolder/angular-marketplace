import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  resource,
  viewChild,
} from '@angular/core';
import { RecordHistory } from '@marketplace/core/activity/ui';
import { RecordFields } from '@marketplace/core/activity/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  Decision,
  DecisionChoice,
  DecisionForm,
} from '@marketplace/core/processes/ui';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ABUSE_REPORT_REASON_OPTIONS } from '@marketplace/entities/abuse-report/model';
import {
  Listing,
  LISTING_KIND,
  LISTING_STATUSES,
} from '@marketplace/entities/listing/model';
import {
  ListingDecision,
  ModerationStore,
  PicturePrints,
  ReviewDesk,
} from '@marketplace/operations/moderation/data-access';
import {
  CheckedListing,
  LookAlikes,
  PolicyHints,
  SellerGlance,
} from '@marketplace/operations/moderation/ui';
import {
  HouseRules,
  PolicyHint,
  REJECTION_REASONS,
  findLookAlikes,
  hintsFor,
} from '@marketplace/operations/moderation/util';
import { SecondLook } from '../second-look/second-look';

type Verdict = ListingDecision['value'];

const NO_PRINTS = new Map<string, string>();
/** Of each other listing. Copies are nearly always among the first. */
const PICTURES_TO_COMPARE = 2;

/** One listing with everything that helps to decide about it, and the decision. */
@Component({
  selector: 'operations-listing-check',
  imports: [
    Alert,
    CheckedListing,
    ChoicePipe,
    DecisionForm,
    ErrorMessage,
    KindLabel,
    LoadingState,
    LookAlikes,
    PolicyHints,
    RecordHistory,
    SecondLook,
    SellerGlance,
    TextPipe,
  ],
  templateUrl: './listing-check.html',
  styleUrl: './listing-check.scss',
})
export class ListingCheck {
  protected readonly listingKind = LISTING_KIND;
  private readonly store = inject(ModerationStore);
  private readonly prints = inject(PicturePrints);
  private readonly desk = inject(ReviewDesk);

  readonly listing = input.required<Listing>();
  readonly rules = input.required<HouseRules>();
  readonly canDecide = input.required<boolean>();
  readonly decided = output<ListingDecision>();

  private readonly checked = viewChild(CheckedListing);

  protected readonly others = this.store.others(this.listing);
  protected readonly seller = this.store.seller(() => this.listing().sellerId);
  protected readonly reports = this.store.reports(() => this.listing().id);
  private readonly known = computed(() =>
    this.others.hasValue() ? this.others.value() : [],
  );
  protected readonly theirs = this.known;
  private readonly fingerprints = resource({
    params: () => (this.others.hasValue() ? this.known() : undefined),
    loader: ({ params }) =>
      this.prints.of([
        ...this.listing().pictures,
        ...params.flatMap(({ pictures }) =>
          pictures.slice(0, PICTURES_TO_COMPARE),
        ),
      ]),
  });

  protected readonly hints = computed(() =>
    hintsFor(
      this.listing(),
      this.rules(),
      this.known().filter(
        ({ status, categoryId }) =>
          status === 'live' && categoryId === this.listing().categoryId,
      ),
    ),
  );
  /** Same words are found at once, same pictures a moment later. */
  protected readonly lookAlikes = computed(() =>
    findLookAlikes(
      this.listing(),
      this.known(),
      this.rules(),
      this.fingerprints.hasValue() ? this.fingerprints.value() : NO_PRINTS,
    ),
  );
  protected readonly isComparing = computed(
    () => this.others.isLoading() || this.fingerprints.isLoading(),
  );
  protected readonly openedBy = computed(
    () =>
      this.desk
        .desk()
        .looks.find(
          ({ listingId, isMine }) => listingId === this.listing().id && !isMine,
        )?.personName,
  );
  protected readonly waits = computed(() => this.listing().status === 'review');
  /** Whoever asked for a second look leaves it to somebody else. */
  protected readonly isMyTurn = computed(
    () =>
      this.canDecide() &&
      this.waits() &&
      !this.desk
        .desk()
        .secondLooks.some(
          ({ listingId, isMine }) => listingId === this.listing().id && isMine,
        ),
  );

  /** Open while somebody says why not. */
  readonly asking = linkedSignal<string, Verdict | undefined>({
    source: () => this.listing().id,
    computation: () => undefined,
  });
  /** The reason a hint brought along comes first. */
  private readonly likely = linkedSignal<string, string | undefined>({
    source: () => this.listing().id,
    computation: () => undefined,
  });
  protected readonly choices = computed(
    (): readonly DecisionChoice<Verdict>[] => [
      { value: 'live', label: 'Let it go live', variant: 'primary' },
      {
        value: 'rejected',
        label: 'Send it back',
        variant: 'danger',
        likely: this.likely(),
        reasons: REJECTION_REASONS,
      },
    ],
  );
  protected readonly reasons = ABUSE_REPORT_REASON_OPTIONS;
  protected readonly fields: RecordFields = {
    status: { label: 'Status', options: LISTING_STATUSES },
    title: 'Title',
    description: 'Description',
    price: 'Price',
    pictures: 'Pictures',
    categoryName: 'Category',
  };

  /** For the keyboard. */
  approve(): void {
    if (this.isMyTurn()) this.decided.emit({ value: 'live' });
  }

  sendBack(): void {
    if (this.isMyTurn()) this.asking.set('rejected');
  }

  enlarge(): void {
    this.checked()?.enlarge();
  }

  protected use({ reason }: PolicyHint): void {
    this.likely.set(reason);
    this.asking.set('rejected');
  }

  protected decide({ value, words }: Decision<Verdict>): void {
    this.decided.emit({ value, words });
  }
}
