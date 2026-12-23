import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SearchEngineScoreWidget } from '../search-engine-score-widget/search-engine-score-widget';

describe(SearchEngineScoreWidget, () => {
  it('weighs all parts the same', async () => {
    mountSearchEngineScore();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('75');
  });

  it('says what matters', async () => {
    mountSearchEngineScore();

    expect(
      (await screen.findAllByText('A very good match')).length,
    ).toBeGreaterThan(0);
  });

  function mountSearchEngineScore(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SearchEngineScoreWidget);
  }
});
