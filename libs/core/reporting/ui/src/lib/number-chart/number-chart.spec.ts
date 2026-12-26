import { inputBinding, resource } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { NumberChart } from './number-chart';

const range = { from: '2026-03-01', to: '2026-03-04' };

describe(NumberChart, () => {
  it('names the best and the worst day', async () => {
    mountNumberChart({ days: [20, 42, null, 22] });

    const highest = await screen.findByText('Highest');
    expect(highest.closest('div')?.textContent).toContain('42');
    const lowest = screen.getByText('Lowest');
    expect(lowest.closest('div')?.textContent).toContain('20');
  });

  it('names no best day when all are the same', async () => {
    mountNumberChart({ days: [7, 7, 7, 7] });

    expect(
      await screen.findByRole('table', { name: 'Times shown' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Highest')).toBeNull();
  });

  function mountNumberChart({ days }: { days: (number | null)[] }) {
    const report = TestBed.runInInjectionContext(() =>
      resource({
        loader: () => Promise.resolve(createMetricReport({ range, days })),
      }),
    );
    TestBed.createComponent(NumberChart, {
      bindings: [
        inputBinding('report', () => report),
        inputBinding('metrics', () => [
          { name: 'impressions', label: 'Times shown', unit: 'number' },
        ]),
        inputBinding('name', () => 'impressions'),
      ],
    });
  }
});
