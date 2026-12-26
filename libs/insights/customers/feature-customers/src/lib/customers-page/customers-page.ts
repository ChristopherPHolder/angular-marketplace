import { Component, computed, inject, linkedSignal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FileSaver } from '@marketplace/core/documents/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Modules } from '@marketplace/core/modules/util';
import { MovingList } from '@marketplace/core/motion/ui';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { metricFormat, toCsv } from '@marketplace/core/reporting/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListOrder, ListToolbar } from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CustomersStore } from '@marketplace/insights/customers/data-access';
import {
  CustomerGroup,
  CustomerOrder,
  inGroup,
  inOrder,
  sumsOf,
} from '@marketplace/insights/customers/util';
import { CustomerRow } from '../customer-row/customer-row';

const GROUPS: readonly { value: CustomerGroup; label: string }[] = [
  { value: 'all', label: 'Everybody' },
  { value: 'back', label: 'Came back' },
  { value: 'quiet', label: 'Quiet lately' },
];
const ORDERS = [
  { value: '-spent', label: 'Spent most first' },
  { value: '-lastAt', label: 'Bought last first' },
  { value: '-orders', label: 'Came most often first' },
  { value: 'name', label: 'From A to Z' },
] as const satisfies readonly ListOrder[];
/** More of them come when somebody asks. */
const AT_ONCE = 50;

/** Everybody who bought from this shop, and who of them came back. */
@Component({
  selector: 'insights-customers-page',
  imports: [
    Button,
    CustomerRow,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    MovingList,
    NumberPipe,
    PageHeading,
    PageLayout,
    SegmentedControl,
    SegmentedOption,
    Slot,
    TextPipe,
  ],
  templateUrl: './customers-page.html',
  styleUrl: './customers-page.scss',
})
export class CustomersPage {
  private readonly texts = inject(Texts);
  private readonly saver = inject(FileSaver);
  private readonly now = new Date();

  protected readonly groups = GROUPS;
  protected readonly orders = ORDERS;
  protected readonly percent: Intl.NumberFormatOptions = {
    style: 'percent',
    maximumFractionDigits: 0,
  };
  protected readonly money = metricFormat(
    'money',
    inject(MarketStore).configuration().currency,
  );
  protected readonly hasSales = inject(Modules).isOn('selling/sales');
  protected readonly address = injectAddressValues(() => ({
    show: 'all',
    q: '',
    sort: '-spent',
  }));
  protected readonly customers = inject(CustomersStore).customers();
  private readonly all = computed(() =>
    this.customers.hasValue() ? this.customers.value() : [],
  );
  protected readonly sums = computed(() => sumsOf(this.all()));
  protected readonly most = computed(() =>
    Math.max(0, ...this.all().map(({ spent }) => spent)),
  );
  protected readonly group = computed(
    (): CustomerGroup =>
      GROUPS.find(({ value }) => value === this.address.values().show)?.value ??
      'all',
  );
  protected readonly sort = computed(
    (): CustomerOrder =>
      ORDERS.find(({ value }) => value === this.address.values().sort)?.value ??
      '-spent',
  );
  protected readonly found = computed(() => {
    const words = this.address.values().q.trim().toLowerCase();
    return inOrder(
      this.all().filter(
        (one) =>
          inGroup(one, this.group(), this.now) &&
          one.name.toLowerCase().includes(words),
      ),
      this.sort(),
    );
  });
  protected readonly limit = linkedSignal({
    source: this.found,
    computation: () => AT_ONCE,
  });
  protected readonly shown = computed(() =>
    this.found().slice(0, this.limit()),
  );

  constructor() {
    describePage(() => ({ title: 'Customers', isPrivate: true }));
  }

  protected more(): void {
    this.limit.update((limit) => limit + AT_ONCE);
  }

  protected save(): void {
    this.saver.saveCsv(
      this.texts.text('Customers'),
      toCsv(
        ['Name', 'Orders', 'Spent', 'First', 'Last'],
        this.found().map(({ name, orders, spent, firstAt, lastAt }) => [
          name,
          orders,
          spent,
          firstAt.slice(0, 10),
          lastAt.slice(0, 10),
        ]),
      ),
    );
  }
}
