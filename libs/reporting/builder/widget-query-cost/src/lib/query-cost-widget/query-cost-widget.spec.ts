import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { QueryCostWidget } from '../query-cost-widget/query-cost-widget';

describe(QueryCostWidget, () => {
  it('weighs all parts the same', async () => {
    mountQueryCost();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('62');
  });

  it('says what matters', async () => {
    mountQueryCost();

    expect((await screen.findAllByText('Noticeable')).length).toBeGreaterThan(
      0,
    );
  });

  function mountQueryCost(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(QueryCostWidget);
  }
});
