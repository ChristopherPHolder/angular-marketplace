import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { ReportDescription } from '@marketplace/core/reporting/util';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ReportPage } from './report-page';

const TRAFFIC: ReportDescription = {
  page: 'insights/traffic/traffic',
  title: 'Traffic',
  intro: 'Who comes by, and from where.',
  metrics: ['views', 'visitors', 'time-on-page'],
  splits: [
    { name: 'source', label: 'Source', heading: 'By source' },
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      metric: 'visitors',
      link: 'insights/visibility/listing-visibility',
      permission: 'insights.visibility.view',
    },
  ],
  notes: [{ heading: 'A quiet January', text: 'It is like this every year.' }],
};

const ONE_LISTING: ReportDescription = {
  page: 'insights/visibility/listing-visibility',
  title: 'Visibility of a listing',
  intro: 'How often people see it.',
  metrics: ['impressions'],
  scope: 'listing',
  parent: { path: 'insights/visibility', title: 'Visibility' },
  actions: [{ name: 'boost.start', label: 'Boost it', icon: 'sparkles' }],
};

const BENCHMARK: ReportDescription = {
  page: 'insights/benchmarks/compare-with-similar-sellers',
  title: 'Compare with similar sellers',
  intro: 'You and thirty shops like yours.',
  metrics: ['views'],
  comparedWith: 'similar',
};

const FUNNEL: ReportDescription = {
  page: 'insights/conversion/sales-funnel',
  title: 'Sales funnel',
  intro: 'From the first look to the paid order.',
  metrics: ['views'],
  drawnAs: 'funnel',
  splits: [{ name: 'step', label: 'Step', heading: 'Step by step' }],
};

const MARCH = 'from=2026-03-01&to=2026-03-07';

describe(ReportPage, () => {
  it('says what it is about, on the page and in the tab of the browser', async () => {
    await open();

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Traffic' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('A quiet January')).toBeInstanceOf(HTMLElement);
    await expect.poll(() => document.title).toBe('Traffic · Wheels');
  });

  it('speaks the language of the market', async () => {
    await open({ texts: { Traffic: 'Besuche', Views: 'Aufrufe' } });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Besuche' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Aufrufe' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('asks for the last 30 days, in the name of its part of the business', async () => {
    const { api } = await open({ query: '' });

    await screen.findByRole('heading', { level: 2, name: 'Views' });

    const [{ params }] = api.reads;
    expect(params).toMatchObject({
      module: 'insights/traffic',
      against: 'before',
    });
    expect(
      Date.parse(String(params['to'])) - Date.parse(String(params['from'])),
    ).toBe(29 * 86_400_000);
  });

  it('draws the number somebody presses, and keeps it in the address', async () => {
    const { router } = await open();

    await userEvent.click(
      await screen.findByRole('button', { name: /Visitors/ }),
    );

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Visitors' }),
    ).toBeInstanceOf(HTMLElement);
    expect(router.url).toContain('number=visitors');
    expect(router.url).toContain(MARCH);
  });

  it('compares with last year', async () => {
    const { api } = await open();
    await screen.findByText(/Mar 1.*compared with Feb 22/);

    await userEvent.selectOptions(
      screen.getByLabelText('Compared with'),
      'last-year',
    );

    expect(
      await screen.findByText(/compared with Mar 2 .* 8, 2025/),
    ).toBeInstanceOf(HTMLElement);
    expect(api.reads.at(-1)?.params).toMatchObject({ against: 'last-year' });
  });

  it('compares with other shops where that is what it is about', async () => {
    const { api } = await open({ path: 'insights/benchmarks' });

    expect(
      await screen.findByText(
        'Mar 1 – 7, 2026, compared with shops like yours',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.reads[0].params).toMatchObject({ against: 'similar' });

    await userEvent.selectOptions(
      screen.getByLabelText('Compared with'),
      'before',
    );
    expect(await screen.findByText(/compared with Feb 22/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows the last days when the address has nonsense', async () => {
    const { api } = await open({ query: 'from=2026-13-99&to=never&by=moon' });

    await screen.findByRole('heading', { level: 2, name: 'Views' });

    expect(api.reads[0].params['to']).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(
      screen.getByRole('heading', { name: 'Views: By source' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('has steps that are no parts of a whole', async () => {
    await open({ path: 'insights/conversion' });

    expect(
      await screen.findByRole('heading', { name: 'Step by step' }),
    ).toBeInstanceOf(HTMLElement);
    const table = await screen.findByRole('table', { name: 'Step by step' });
    const heads = within(table).getAllByRole('columnheader');
    expect(heads.map((head) => head.textContent.trim())).toEqual([
      'Step',
      'How many',
      'Difference',
    ]);
  });

  describe('the parts', () => {
    it('can be split another way, of the number that fits', async () => {
      const { router } = await open();
      expect(
        await screen.findByRole('rowheader', { name: 'Newsletter' }),
      ).toBeInstanceOf(HTMLElement);

      await userEvent.click(screen.getByRole('radio', { name: 'Listing' }));

      expect(
        await screen.findByRole('heading', { name: 'Visitors: By listing' }),
      ).toBeInstanceOf(HTMLElement);
      expect(router.url).toContain('by=listing');
    });

    it('lead to their own page', async () => {
      await open({
        query: `${MARCH}&by=listing`,
        permissions: ['insights.visibility.view'],
      });

      const link = await screen.findByRole('link', { name: 'Trail Pro' });

      expect(link.getAttribute('href')).toBe(
        '/wheels/insights/visibility/listing-visibility/demo:4',
      );
    });

    it('are only names for people who can’t go there', async () => {
      await open({ query: `${MARCH}&by=listing` });

      await screen.findByRole('rowheader', { name: 'Trail Pro' });

      expect(screen.queryByRole('link', { name: 'Trail Pro' })).toBeNull();
    });

    it('fail on their own, and can be tried again', async () => {
      const { api } = await open({
        prepare: (api) => api.fail('GET', 'reports/views/by/source'),
      });
      await screen.findByRole('heading', { level: 2, name: 'Views' });
      const again = await screen.findByRole('button', { name: 'Try again' });

      api.onGet('reports/views/by/source', [{ label: 'Harbour', value: 6 }]);
      await userEvent.click(again);

      expect(
        await screen.findByRole('rowheader', { name: 'Harbour' }),
      ).toBeInstanceOf(HTMLElement);
    });
  });

  describe('the numbers behind the chart', () => {
    it('can be read as a table', async () => {
      await open();

      await userEvent.click(
        await screen.findByRole('button', { name: 'Show the numbers' }),
      );

      const table = await screen.findByRole('table', {
        name: 'Views and how it changed',
      });
      const row = within(table).getByRole('row', { name: /Mar 3/ });
      const cells = within(row).getAllByRole('cell');
      expect(cells.map((cell) => cell.textContent.trim())).toEqual([
        '6',
        '4',
        expect.stringContaining('+50%'),
      ]);
    });

    it('can be saved as a file, and so can the parts', async () => {
      const { files } = await open();
      await screen.findByRole('rowheader', { name: 'Newsletter' });

      for (const save of screen.getAllByRole('button', {
        name: 'Save as a file',
      })) {
        await userEvent.click(save);
      }

      const [chart, parts] = files.saved;
      expect(chart.name).toBe('Views');
      expect(chart.csv).toContain('2026-03-01,2026-03-01,6,4');
      expect(parts).toMatchObject({
        name: 'Views: By source',
        csv: expect.stringContaining('Newsletter,64,50'),
      });
    });
  });

  it('can be tried again when it couldn’t count', async () => {
    const { api } = await open({
      prepare: (api) => api.fail('GET', 'reports/views'),
    });
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet('reports/views', answerMetric('views', { perDay: 6 }));
    await userEvent.click(again);

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Views' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says so when nothing was measured', async () => {
    await open({
      prepare: (api) =>
        api.onGet('reports/views', answerMetric('views', { perDay: 0 })),
    });

    expect(
      await screen.findByRole('heading', { name: 'Nothing was measured' }),
    ).toBeInstanceOf(HTMLElement);
  });

  describe('about one thing', () => {
    const openListing = () =>
      open({ path: 'insights/visibility/listing-visibility/demo:4' });

    it('has its name', async () => {
      const { api } = await openListing();

      expect(
        await screen.findByRole('heading', { level: 1, name: 'Trail Pro' }),
      ).toBeInstanceOf(HTMLElement);
      await expect.poll(() => document.title).toBe('Trail Pro · Wheels');
      expect(api.reads[0].params).toMatchObject({ listing: 'demo:4' });
    });

    it('leads back to all of them', async () => {
      await openListing();

      const back = await screen.findByRole('link', { name: 'Visibility' });

      expect(back.getAttribute('href')).toBe('/wheels/insights/visibility');
    });

    it('offers what can be done about it', async () => {
      await openListing();

      await userEvent.click(
        await screen.findByRole('button', { name: 'Boost it' }),
      );

      expect(TestBed.inject(ActionsFake).ran()).toEqual([
        { name: 'boost.start', params: { listingId: 'demo:4' } },
      ]);
    });
  });

  interface Options {
    readonly path?: string;
    readonly query?: string;
    readonly permissions?: readonly string[];
    readonly texts?: Readonly<Record<string, string>>;
    readonly prepare?: (api: ApiClientFake) => void;
  }

  async function open({
    path = 'insights/traffic',
    query = MARCH,
    permissions = [],
    texts = {},
    prepare,
  }: Options = {}) {
    const files = new FileSaverFake();
    TestBed.configureTestingModule({
      providers: [
        provideActionsFake(),
        provideApiClientFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideMarket({ market: 'wheels', name: 'Wheels', texts }),
        provideSignedInUser({ ...userMother.seller(), permissions }),
        { provide: FileSaver, useValue: files },
        provideRouter([
          {
            path: 'wheels/insights/traffic',
            component: ReportPage,
            data: { report: TRAFFIC },
          },
          {
            path: 'wheels/insights/conversion',
            component: ReportPage,
            data: { report: FUNNEL },
          },
          {
            path: 'wheels/insights/benchmarks',
            component: ReportPage,
            data: { report: BENCHMARK },
          },
          {
            path: 'wheels/insights/visibility/listing-visibility/:id',
            component: ReportPage,
            data: { report: ONE_LISTING },
          },
        ]),
      ],
    });
    const api = TestBed.inject(ApiClientFake)
      .onGet('reports/views', answerMetric('views', DAYS))
      .onGet('reports/visitors', answerMetric('visitors', DAYS))
      .onGet('reports/time-on-page', answerMetric('time-on-page', DAYS))
      .onGet(
        'reports/impressions',
        answerMetric('impressions', { ...DAYS, about: 'Trail Pro' }),
      )
      .onGet('reports/views/by/source', [
        { id: 'newsletter', label: 'Newsletter', value: 64, before: 50 },
        { id: 'ads', label: 'Ads', value: 31, before: 40 },
      ])
      .onGet('reports/views/by/step', [
        { label: 'Saw it', value: 90, before: 80 },
        { label: 'Paid', value: 4, before: 4 },
      ])
      .onGet('reports/visitors/by/listing', [
        { id: 'demo:4', label: 'Trail Pro', value: 12 },
      ]);
    prepare?.(api);
    await RouterTestingHarness.create(`/wheels/${path}?${query}`);
    return { api, files, router: TestBed.inject(Router) };
  }

  const DAYS = { perDay: 6, perDayBefore: 4 };

  class FileSaverFake {
    readonly saved: { readonly name: string; readonly csv: string }[] = [];

    saveCsv(name: string, csv: string): void {
      this.saved.push({ name, csv });
    }
  }
});
