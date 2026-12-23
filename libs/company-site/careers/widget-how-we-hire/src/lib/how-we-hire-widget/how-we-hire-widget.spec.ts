import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { HowWeHireWidget } from './how-we-hire-widget';

describe(HowWeHireWidget, () => {
  it('adds up how long everything takes', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(),
        provideWidget({
          options: {
            text: 'About {days} days.',
            steps: [
              { name: 'You write' },
              { name: 'We talk', days: 4 },
              { name: 'We decide', days: 3 },
            ],
          },
        }),
      ],
    });
    TestBed.createComponent(HowWeHireWidget);

    expect(await screen.findByText('About 7 days.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen
        .getAllByRole('listitem')
        .map(({ textContent }) => textContent?.replace(/\s+/g, ' ').trim()),
    ).toEqual(['You write Day one', 'We talk By day 4', 'We decide By day 7']);
  });
});
