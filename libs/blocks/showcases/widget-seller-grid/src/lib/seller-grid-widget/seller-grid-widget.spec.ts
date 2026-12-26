import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideShowcasesFakes } from '@marketplace/blocks/showcases/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { SellerGridWidget } from '../seller-grid-widget/seller-grid-widget';

describe(SellerGridWidget, () => {
  it('shows only who does what was asked for', async () => {
    mountSellerGrid({ options: { specialties: ['Repairs'] } });

    await screen.findByText('Dock & Daughters');

    expect(screen.queryByText('Fennel & Finch')).toBeNull();
  });

  it('can show them by their logo, each a link to their page', async () => {
    mountSellerGrid({ design: 'logos' });

    const link = await screen.findByRole('link', { name: 'Dock & Daughters' });

    expect(link.getAttribute('href')).toBe('/wheels/listing/sellers/demo:2');
  });

  function mountSellerGrid(placed: Partial<PlacedWidget>) {
    const status = 'active';
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes({
          sellers: [
            sellerMother.build({
              id: 'demo:1',
              status,
              name: 'Fennel & Finch',
              specialties: ['Paint'],
            }),
            sellerMother.build({
              id: 'demo:2',
              status,
              name: 'Dock & Daughters',
              specialties: ['Repairs'],
            }),
          ],
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(SellerGridWidget);
  }
});
