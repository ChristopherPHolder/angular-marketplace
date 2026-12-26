import { Binding, inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { marketMother } from '@marketplace/core/configuration/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { DateRange, MetricReport } from '@marketplace/core/reporting/util';
import { BreakdownTable } from './breakdown-table/breakdown-table';
import { DateRangePicker } from './date-range-picker/date-range-picker';
import { MetricTile } from './metric-tile/metric-tile';

describe(MetricTile, () => {
  it('shows the number and how it changed', async () => {
    const { read } = mountTile(
      createMetricReport({ value: 1500, before: 1200 }),
    );

    await expect.poll(read).toContain('1,500');
    expect(read()).toContain('+25%');
    expect(read()).toContain('More than before');
  });

  it('says that it is loading', async () => {
    const { read, report } = mountTile(undefined);
    await expect.poll(read).toContain('Loading');

    report.set(createMetricReport({ value: 7, before: 0 }));

    await expect.poll(read).toContain('New');
  });

  it('says that it couldn’t count, instead of loading forever', async () => {
    const { read } = mountTile(
      undefined,
      inputBinding('hasFailed', () => true),
    );

    await expect.poll(read).toContain('We couldn’t count this');
    expect(read()).not.toContain('Loading');
  });

  it('has no number where nobody counts', async () => {
    const { read } = mountTile(
      createMetricReport({ value: 0, before: 0, isUnknown: true }),
    );

    await expect.poll(read).toContain('Nobody counts this here yet');
    expect(read()).not.toContain('0');
  });

  it('says what it is compared with', async () => {
    const { read } = mountTile(
      createMetricReport({ value: 1500, before: 1200 }),
      inputBinding('comparedWith', () => 'last-year'),
    );

    await expect.poll(read).toContain('vs. last year');
  });

  function mountTile(start: MetricReport | undefined, ...more: Binding[]) {
    const report = signal(start);
    const { nativeElement } = TestBed.createComponent(MetricTile, {
      bindings: [
        inputBinding('label', () => 'Views'),
        inputBinding('report', report),
        ...more,
      ],
    });
    return {
      report,
      read: () => (nativeElement as HTMLElement).textContent,
    };
  }
});

describe(BreakdownTable, () => {
  it('starts with the largest part', async () => {
    TestBed.createComponent(BreakdownTable, {
      bindings: [
        inputBinding('label', () => 'Views by country'),
        inputBinding('partLabel', () => 'Country'),
        inputBinding('valueLabel', () => 'Views'),
        inputBinding('parts', () => [
          { label: 'Spain', value: 10 },
          { label: 'Italy', value: 30 },
        ]),
      ],
    });

    await expect
      .poll(() =>
        screen
          .queryAllByRole('row')
          .map((row) =>
            [...row.children].map((cell) => cell.textContent.trim()),
          ),
      )
      .toEqual([
        ['Country', 'Views', 'Share of total'],
        ['Italy', '30', '75%'],
        ['Spain', '10', '25%'],
      ]);
  });
});

describe('parts with pages of their own', () => {
  it('lead there', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(MarketStore).use(marketMother.sneakers());
    TestBed.createComponent(BreakdownTable, {
      bindings: [
        inputBinding('label', () => 'Views by listing'),
        inputBinding('partLabel', () => 'Listing'),
        inputBinding('valueLabel', () => 'Views'),
        inputBinding('link', () => 'insights/visibility/listing-visibility'),
        inputBinding('parts', () => [
          { id: 'demo:4', label: 'Trail Pro', value: 10 },
          { label: 'All others', value: 3 },
        ]),
      ],
    });

    const links = await screen.findAllByRole('link');

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/sneakers/insights/visibility/listing-visibility/demo:4',
    ]);
  });
});

describe('a ranking', () => {
  it('leaves out shares of numbers that don’t add up', async () => {
    TestBed.createComponent(BreakdownTable, {
      bindings: [
        inputBinding('label', () => 'Best rated'),
        inputBinding('partLabel', () => 'Seller'),
        inputBinding('valueLabel', () => 'Rating'),
        inputBinding('parts', () => [{ label: 'Harbour Lights', value: 4.8 }]),
        inputBinding('hideShares', () => true),
      ],
    });

    await screen.findByRole('columnheader', { name: 'Rating' });
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getAllByRole('cell')).toHaveLength(1);
  });
});

describe(DateRangePicker, () => {
  it('fills in the dates of a preset', async () => {
    const { range } = mountPicker();

    await userEvent.selectOptions(
      await screen.findByLabelText('Period'),
      'last-month',
    );

    expect(range()).toEqual({ from: '2026-02-01', to: '2026-02-28' });
    expect(screen.queryByLabelText('From')).toBeNull();
  });

  it('turns dates that are the wrong way around', async () => {
    const { range } = mountPicker();
    await userEvent.selectOptions(await screen.findByLabelText('Period'), '');

    expect(readValue('From')).toBe('2026-03-03');
    fireEvent.change(await screen.findByLabelText('To'), {
      target: { value: '2026-02-20' },
    });

    expect(range()).toEqual({ from: '2026-02-20', to: '2026-03-03' });
    await expect.poll(() => readValue('Period')).toBe('');
  });

  it('looks ahead for a forecast', async () => {
    const { range } = mountPicker(inputBinding('looksAhead', () => true));

    await userEvent.selectOptions(
      await screen.findByLabelText('Period'),
      'next-2-weeks',
    );

    expect(range()).toEqual({ from: '2026-03-10', to: '2026-03-23' });
    expect(screen.queryByRole('option', { name: 'Last month' })).toBeNull();
  });

  function mountPicker(...more: Binding[]) {
    const range = signal<DateRange>({ from: '2026-03-03', to: '2026-03-09' });
    TestBed.createComponent(DateRangePicker, {
      bindings: [
        twoWayBinding('range', range),
        inputBinding('today', () => '2026-03-09'),
        ...more,
      ],
    });
    return { range };
  }

  function readValue(label: string) {
    return (screen.getByLabelText(label) as HTMLInputElement).value;
  }
});
