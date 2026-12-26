import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { DateRange, countDays } from '@marketplace/core/reporting/util';
import { provideSummaryFakes } from '@marketplace/insights/summary/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { InsightsHomePage } from './insights-home-page';

describe(InsightsHomePage, () => {
  it('says how the shop did, next to the time before', async () => {
    openPage({ revenue: [900, 1000] });

    expect(
      await screen.findByText(
        'You earned €900, 10% less than in the same time before.',
      ),
    ).toBeTruthy();
  });

  it('leads from each number to the page that says more', async () => {
    openPage();

    const revenue = await screen.findByRole('link', { name: /^Revenue/ });
    expect(revenue.getAttribute('href')).toBe('/wheels/insights/revenue');
  });

  it('puts first what changed most, whichever number it is in', async () => {
    openPage();

    const heading = await screen.findByRole('heading', {
      name: 'What changed most',
    });
    const list = within(heading.parentElement as HTMLElement);
    const items = await list.findAllByRole('listitem');
    expect(
      items.map((item) => item.querySelector('strong')?.textContent),
    ).toEqual(['Newsletter', 'Lamp']);
    expect(items[0].textContent).toContain('300 instead of 100');
  });

  it('counts other days when somebody asks for them', async () => {
    const api = openPage();
    await screen.findByText(/^You earned/);

    await userEvent.click(screen.getByRole('radio', { name: '7 days' }));

    await expect
      .poll(() => countDays(api.reads.at(-1)?.params as unknown as DateRange))
      .toBe(7);
  });

  function openPage({ revenue: [value, before] = [900, 1000] } = {}) {
    TestBed.configureTestingModule({
      providers: [provideSummaryFakes(), provideRouter([])],
    });
    const api = TestBed.inject(ApiClientFake);
    for (const metric of ['revenue', 'orders', 'visitors', 'favorites']) {
      api.onGet(`reports/${metric}`, ({ params: { from, to } }) => ({
        metric,
        range: { from, to },
        days: [value],
        value,
        before,
      }));
    }
    api.onGet('reports/revenue/by/listing', [
      { id: 'demo:1', label: 'Lamp', value: 800, before: 900 },
      { id: 'demo:2', label: 'Chair', value: 100, before: 100 },
    ]);
    api.onGet('reports/views/by/source', [
      { label: 'Direct', value: 200, before: 200 },
      { label: 'Newsletter', value: 300, before: 100 },
    ]);
    TestBed.createComponent(InsightsHomePage);
    return api;
  }
});
