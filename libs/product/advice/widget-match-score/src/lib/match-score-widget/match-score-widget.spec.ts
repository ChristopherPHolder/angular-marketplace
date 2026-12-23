import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MatchScoreWidget } from '../match-score-widget/match-score-widget';

describe(MatchScoreWidget, () => {
  it('weighs all parts the same', async () => {
    mountMatchScore();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('78');
  });

  it('says what matters', async () => {
    mountMatchScore();

    expect(
      (await screen.findAllByText('A very good match')).length,
    ).toBeGreaterThan(0);
  });

  function mountMatchScore(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MatchScoreWidget);
  }
});
