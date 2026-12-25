import {
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { FileSaver } from '@marketplace/core/documents/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Modules } from '@marketplace/core/modules/util';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { NOTHING_SELECTED, Selection } from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderStatus } from '@marketplace/entities/order/model';
import { StageTab, StageTabs } from '@marketplace/selling/parts/ui';
import { SalesStore } from '@marketplace/selling/sales/data-access';
import {
  WORK_STAGES,
  saleSteps,
  salesFile,
  statusesOf,
} from '@marketplace/selling/sales/util';
import { PickList } from '../pick-list/pick-list';
import { SalesTable } from '../sales-table/sales-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-placedAt', label: 'Newest first' },
  { value: 'placedAt', label: 'Oldest first' },
  { value: '-total', label: 'Highest amount first' },
];

/** Everything that was sold, in the order it has to be packed. */
@Component({
  selector: 'selling-sales-page',
  imports: [
    Alert,
    BulkActions,
    Button,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PickList,
    SalesTable,
    Slot,
    StageTabs,
    TextPipe,
  ],
  templateUrl: './sales-page.html',
  styleUrl: './sales-page.scss',
})
export class SalesPage {
  private readonly store = inject(SalesStore);
  private readonly permissions = inject(Permissions);
  private readonly modules = inject(Modules);
  private readonly printer = inject(DocumentPrinter);
  private readonly saver = inject(FileSaver);
  private readonly texts = inject(Texts);
  private readonly paper = viewChild(PickList, { read: ElementRef });

  protected readonly canManage = computed(() =>
    this.permissions.can('selling.sales.manage'),
  );
  protected readonly canLabel = computed(() =>
    this.modules.isOn('selling/shipping'),
  );
  protected readonly address = injectListAddress({
    // What waits longest has to leave first.
    sort: 'placedAt',
    filters: ['stage'],
  });
  protected readonly list = this.store.list(() => {
    const { filters: { stage, ...others } = {}, ...asked } =
      this.address.request();
    return { ...asked, filters: { ...others, status: statusesOf(stage) } };
  });
  protected readonly orders = ORDERS;
  protected readonly tabs: readonly StageTab[] = WORK_STAGES.map(
    ({ name, label, statuses }) => ({
      value: name,
      label,
      count: this.store.count({ status: statuses.join() }),
    }),
  );

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  /** Cancelling is a decision about one sale, and not about twenty. */
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (order) =>
      saleSteps(order, this.store.nextOf(order)).filter(
        ({ isFinal }) => !isFinal,
      ),
    ),
  );
  protected readonly ids = computed(() => [...this.chosen()].join());
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Sales', isPrivate: true }));
  }

  protected async moveAll(status: OrderStatus): Promise<void> {
    const possible = this.chosenOnes().filter((order) =>
      saleSteps(order, this.store.nextOf(order)).some(
        ({ value }) => value === status,
      ),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((order) => this.store.move(order, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected print(): void {
    const paper = this.paper()?.nativeElement;
    if (paper) this.printer.print(paper, this.texts.text('Pick list'));
  }

  protected save(): void {
    this.saver.saveCsv(this.texts.text('Sales'), salesFile(this.chosenOnes()));
  }
}
