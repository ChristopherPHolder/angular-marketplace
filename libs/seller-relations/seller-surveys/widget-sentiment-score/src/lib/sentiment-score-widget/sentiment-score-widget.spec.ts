import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SentimentScoreWidget } from '../sentiment-score-widget/sentiment-score-widget';

describe(SentimentScoreWidget, () => {
  it('weighs all parts the same', async () => {
    mountSentimentScore();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('70');
  });

  it('says what matters', async () => {
    mountSentimentScore();

    expect((await screen.findAllByText('Mixed')).length).toBeGreaterThan(0);
  });

  function mountSentimentScore(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SentimentScoreWidget);
  }
});
