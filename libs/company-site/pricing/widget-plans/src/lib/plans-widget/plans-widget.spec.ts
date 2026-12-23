import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { PlansWidget } from './plans-widget';

describe(PlansWidget, () => {
  it('says what a month costs, also for whoever pays once a year', async () => {
    await mountPlans();
    expect(cardOf('Plus')).toContain('€30 a month');

    await userEvent.click(screen.getByRole('radio', { name: 'Once a year' }));

    await expect.poll(() => cardOf('Plus')).toContain('€24 a month');
  });

  it('gives no advice before somebody says how much they sell', async () => {
    await mountPlans();

    expect(screen.queryByText('Costs you least')).toBeNull();
  });

  it('shows the plan that costs least, also when it is the free one', async () => {
    await mountPlans();

    moveTo('How many things do you sell in a month?', '10');
    await expect.poll(() => cardOf('Start')).toContain('Costs you least');
    expect(cardOf('Start')).toContain('€40 a month for what you sell');

    moveTo('How many things do you sell in a month?', '100');
    await expect.poll(() => cardOf('Plus')).toContain('Costs you least');
  });

  it('says from when on the larger one pays off', async () => {
    await mountPlans();

    // 30 a month more, and 2 less for every sale of 40.
    expect(
      screen.getByText(
        'From 16 sales a month, Plus costs you less than Start.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('compares what is in them', async () => {
    await mountPlans();

    const row = screen.getByRole('row', { name: /A page of your own/ });
    expect(within(row).getByRole('img', { name: 'No' })).toBeInstanceOf(
      Element,
    );
    expect(within(row).getByRole('img', { name: 'Yes' })).toBeInstanceOf(
      Element,
    );
  });

  const cardOf = (plan: string) =>
    screen
      .getByRole('heading', { name: new RegExp(`^${plan}`) })
      .closest('li')
      ?.textContent?.replace(/\s+/g, ' ');

  function moveTo(label: RegExp | string, value: string) {
    const slider = screen.getByRole<HTMLInputElement>('slider', {
      name: new RegExp(`^${String(label).replace('?', '\\?')}`),
    });
    slider.value = value;
    slider.dispatchEvent(new Event('input'));
  }

  async function mountPlans() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideMarket({ currency: 'EUR', language: 'en' }),
        provideWidget({
          options: {
            plans: [
              { name: 'Start', monthly: 0, percent: 10 },
              { name: 'Plus', monthly: 30, yearly: 24, percent: 5 },
            ],
            features: [{ name: 'A page of your own', values: ['no', 'yes'] }],
          },
        }),
      ],
    });
    TestBed.createComponent(PlansWidget);
    await screen.findByRole('heading', { name: 'Start' });
  }
});
