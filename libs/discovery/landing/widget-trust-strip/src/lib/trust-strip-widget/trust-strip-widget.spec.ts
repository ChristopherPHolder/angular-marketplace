import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TrustStripWidget } from '../trust-strip-widget/trust-strip-widget';

describe(TrustStripWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountTrustStrip({ design: 'accordion' });
    const heading = await screen.findByText('Thirty days to return');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('has a heading for each text', async () => {
    mountTrustStrip({ design: 'boxes' });

    expect(
      await screen.findByRole('heading', {
        name: 'Thirty days to return',
        level: 3,
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByText('Send it back when it isn’t what you expected.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it.each(['accordion', 'boxes'])(
    'says what matters as “%s”',
    async (design) => {
      mountTrustStrip({ design });

      expect(
        (await screen.findAllByText('Your money is safe')).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountTrustStrip(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TrustStripWidget);
  }
});
