import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { DateRange } from '@marketplace/core/reporting/util';
import { FileSaver } from './file-saver';
import { Reports } from './reports';

describe(Reports, () => {
  it('follows the range', async () => {
    const { reports, api, range } = createReports();
    api.onGet('reports/views', answerMetric('views', { perDay: 10 }));
    const views = TestBed.runInInjectionContext(() =>
      reports.metric('views', range),
    );
    await expect.poll(() => views.value()?.value).toBe(20);

    range.set({ from: '2026-03-01', to: '2026-03-07' });

    await expect.poll(() => views.value()?.value).toBe(70);
  });

  it('asks about one seller only', async () => {
    const { reports, api, range } = createReports();
    api.onGet('reports/views/by/country', [{ label: 'Spain', value: 3 }]);

    const countries = TestBed.runInInjectionContext(() =>
      reports.breakdown('views', 'country', range, { seller: 'demo:4' }),
    );

    await expect.poll(countries.value).toEqual([{ label: 'Spain', value: 3 }]);
    expect(api.reads).toMatchObject([
      { params: { from: '2026-03-08', to: '2026-03-09', seller: 'demo:4' } },
    ]);
  });

  it('waits for a question', async () => {
    const { reports, api, range } = createReports();
    api.onGet('reports/views/by/device', [{ label: 'Phone', value: 3 }]);
    const by = signal<string | undefined>(undefined);
    const parts = TestBed.runInInjectionContext(() =>
      reports.breakdown('views', by, range, () => ({ against: 'last-year' })),
    );
    await TestBed.inject(ApplicationRef).whenStable();
    expect(api.reads).toEqual([]);

    by.set('device');

    await expect.poll(parts.value).toEqual([{ label: 'Phone', value: 3 }]);
    expect(api.reads).toMatchObject([{ params: { against: 'last-year' } }]);
  });

  it('doesn’t ask the same question again', async () => {
    const { reports, api, range } = createReports();
    api.onGet('reports/views', answerMetric('views', { perDay: 10 }));
    const views = TestBed.runInInjectionContext(() =>
      reports.metric('views', range),
    );
    await expect.poll(() => views.value()?.value).toBe(20);

    range.set({ ...range() });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(api.reads).toHaveLength(1);
  });

  function createReports() {
    TestBed.configureTestingModule({ providers: [provideApiClientFake()] });
    return {
      reports: TestBed.inject(Reports),
      api: TestBed.inject(ApiClientFake),
      range: signal<DateRange>({ from: '2026-03-08', to: '2026-03-09' }),
    };
  }
});

describe(FileSaver, () => {
  it('offers a file with the right name', async () => {
    const saved = watchDownloads();

    TestBed.inject(FileSaver).saveCsv('views', 'Day,Views');

    expect(saved).toEqual([{ name: 'views.csv', file: expect.any(Blob) }]);
  });

  /** jsdom can't download anything. */
  function watchDownloads() {
    const saved: { name: string; file: unknown }[] = [];
    let file: unknown;
    const { createObjectURL, revokeObjectURL } = URL;
    URL.createObjectURL = (blob) => {
      file = blob;
      return 'blob:made-up';
    };
    URL.revokeObjectURL = () => undefined;
    const press = (event: Event) => {
      event.preventDefault();
      saved.push({ name: (event.target as HTMLAnchorElement).download, file });
    };
    const create = document.createElement.bind(document);
    document.createElement = (name: string) => {
      const element = create(name);
      element.addEventListener('click', press);
      return element;
    };
    onTestFinished(() => {
      Object.assign(URL, { createObjectURL, revokeObjectURL });
      document.createElement = create;
    });
    return saved;
  }
});
