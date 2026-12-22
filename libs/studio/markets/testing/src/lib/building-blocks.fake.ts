import { Service } from '@angular/core';
import {
  LayoutKind,
  OptionsDeclaration,
  PageStart,
  defineOptions,
  wholeNumber,
} from '@marketplace/core/layout/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';
import {
  Blocks,
  BuildingBlocks,
} from '@marketplace/studio/markets/data-access';

const BLOCKS: Blocks = {
  modules: [
    {
      name: 'purchase/bag',
      label: 'Bag',
      area: 'purchase',
      about: 'What somebody is about to buy.',
      uses: [],
      isAlwaysOn: false,
    },
    {
      name: 'purchase/checkout',
      label: 'Checkout',
      area: 'purchase',
      about: 'From the bag to an order.',
      uses: ['purchase/bag'],
      isAlwaysOn: false,
    },
    {
      name: 'listing/details',
      label: 'Details',
      area: 'listing',
      about: 'One listing.',
      uses: [],
      isAlwaysOn: true,
    },
  ],
  pages: [
    {
      name: 'discovery/landing/landing',
      label: 'Landing',
      module: 'discovery/landing',
      path: '',
      kind: 'landing',
      isForStaff: false,
    },
    {
      name: 'listing-details',
      label: 'Listing details',
      module: 'listing/details',
      path: 'listing/details',
      about: 'listings',
      kind: 'details',
      isForStaff: false,
    },
  ],
  layouts: [
    { kind: 'frame', name: 'header-and-footer', label: 'Header and footer' },
    { kind: 'frame', name: 'bottom-tabs', label: 'Bottom tabs' },
    { kind: 'details', name: 'two-columns', label: 'Two columns' },
    { kind: 'details', name: 'tabs', label: 'Tabs' },
    { kind: 'landing', name: 'magazine', label: 'Magazine' },
    { kind: 'arrangement', name: 'stack', label: 'Stack' },
    { kind: 'arrangement', name: 'columns', label: 'Columns' },
  ],
  widgets: [
    {
      name: 'listing/details/gallery',
      label: 'Gallery',
      module: 'listing/details',
      designs: ['thumbnails-beside', 'full-bleed'],
      isForStaff: false,
    },
    {
      name: 'purchase/bag/buy-box',
      label: 'Buy box',
      module: 'purchase/bag',
      designs: ['full', 'compact'],
      isForStaff: false,
    },
  ],
  interactions: [
    {
      name: 'opening-a-listing',
      label: 'Opening a listing',
      choices: [
        { value: 'go-to-the-page', label: 'Go to the page' },
        { value: 'side-panel', label: 'Side panel' },
      ],
      standard: 'go-to-the-page',
    },
  ],
  topics: [
    { name: 'order.placed', label: 'An order is placed' },
    { name: 'auction.outbid', label: 'Somebody bids more' },
  ],
  fieldTypes: [
    { value: 'text', label: 'Text' },
    { value: 'number', label: 'Number' },
  ],
};

const COLUMNS = defineOptions({
  columns: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Columns'),
});

/** An app made of very little. Only `arrangement/columns` has options. */
@Service({ autoProvided: false })
export class BuildingBlocksFake extends BuildingBlocks {
  readonly languages = [
    { value: 'en', label: 'English' },
    { value: 'de', label: 'Deutsch' },
    { value: 'es', label: 'Español' },
  ];
  private blocks = BLOCKS;
  private readonly starts = new Map<string, PageStart>();
  private readonly settings = new Map<string, WidgetSettings>();

  setBlocks(changes: Partial<Blocks>): void {
    this.blocks = { ...this.blocks, ...changes };
  }

  setWidgetSettings(widget: string, settings: WidgetSettings): void {
    this.settings.set(widget, settings);
  }

  setPageStart(page: string, start: PageStart): void {
    this.starts.set(page, start);
  }

  all(): Promise<Blocks> {
    return Promise.resolve(this.blocks);
  }

  pageStart(page: string): Promise<PageStart | undefined> {
    return Promise.resolve(this.starts.get(page));
  }

  layoutOptions(
    kind: LayoutKind,
    name: string,
  ): Promise<OptionsDeclaration | undefined> {
    return Promise.resolve(
      kind === 'arrangement' && name === 'columns' ? COLUMNS : undefined,
    );
  }

  widgetSettings(name: string): Promise<WidgetSettings | undefined> {
    return Promise.resolve(this.settings.get(name));
  }
}
