import { TestBed } from '@angular/core/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { screen } from '@testing-library/dom';
import { ScoreWidget } from './score-widget';

describe(ScoreWidget, () => {
  it.each([
    { shares: [90, 80], score: '85', verdict: 'Healthy' },
    { shares: [90, 20], score: '55', verdict: 'Shaky' },
    { shares: [], score: '0', verdict: 'Down' },
  ])(
    'weighs all parts the same: $verdict',
    async ({ shares, score, verdict }) => {
      TestBed.configureTestingModule({
        providers: [
          provideWidget({
            options: {
              parts: shares.map((share) => ({ name: `Part ${share}`, share })),
              low: 'Down',
              fair: 'Shaky',
              good: 'Healthy',
            },
          }),
        ],
      });
      TestBed.createComponent(ScoreWidget);

      const ring = await screen.findByRole('progressbar');

      await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe(score);
      expect(screen.getByText(verdict)).toBeInstanceOf(HTMLElement);
    },
  );
});
