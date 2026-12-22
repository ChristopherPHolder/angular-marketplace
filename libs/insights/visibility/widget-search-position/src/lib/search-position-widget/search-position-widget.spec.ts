import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  VisibilitySeed,
  provideVisibilityFakes,
} from '@marketplace/insights/visibility/testing';
import { SearchPositionWidget } from '../search-position-widget/search-position-widget';

describe(SearchPositionWidget, () => {
  it('says how much it changed', async () => {
    mountSearchPosition();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSearchPosition();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountSearchPosition({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: VisibilitySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVisibilityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/position',
      createMetricReport({
        metric: 'position',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(SearchPositionWidget);
  }
});
