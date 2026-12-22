import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PageLinks } from './page-links';

describe(PageLinks, () => {
  it('leads to other pages of the same market, in its words', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'wheels',
          texts: { 'My offers': 'Meine Angebote' },
        }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(PageLinks, {
      bindings: [
        inputBinding('links', () => [
          {
            path: 'purchase/offers',
            label: 'My offers',
            hint: 'What sellers say to your prices.',
          },
          { path: 'purchase/bag', label: 'Bag' },
        ]),
      ],
    });

    expect(
      await screen.findByRole('link', { name: /^Meine Angebote/ }),
    ).toHaveProperty('pathname', '/wheels/purchase/offers');
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });
});
