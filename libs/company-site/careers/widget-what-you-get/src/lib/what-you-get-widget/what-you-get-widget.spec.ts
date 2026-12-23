import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { WhatYouGetWidget } from './what-you-get-widget';

describe(WhatYouGetWidget, () => {
  it('adds up what somebody marks', async () => {
    await mountBenefits();

    await mark(/^Lunch/);
    await mark(/^A bicycle/);
    await expect.poll(readSum).toContain('€1,000');

    await mark(/^Lunch/);
    await expect.poll(readSum).toContain('€600');
  });

  it('doesn’t put a price on what has none', async () => {
    await mountBenefits();

    await mark(/^Days off/);

    expect(
      await screen.findByText(/Nothing of that has a price/),
    ).toBeInstanceOf(HTMLElement);
  });

  const mark = (name: RegExp) =>
    userEvent.click(screen.getByRole('button', { name }));

  const readSum = () => screen.getByRole('status').textContent;

  async function mountBenefits() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ currency: 'EUR', language: 'en' }),
        provideWidget({
          options: {
            benefits: [
              { name: 'Lunch', worth: 400 },
              { name: 'A bicycle', worth: 600 },
              { name: 'Days off' },
            ],
          },
        }),
      ],
    });
    TestBed.createComponent(WhatYouGetWidget);
    await screen.findByText('Lunch');
  }
});
