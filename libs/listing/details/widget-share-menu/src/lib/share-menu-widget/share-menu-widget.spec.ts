import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideDetailsFakes } from '@marketplace/listing/details/testing';
import { ShareMenuWidget } from '../share-menu-widget/share-menu-widget';

const listing = listingMother.build({ id: 'demo:1' });

describe(ShareMenuWidget, () => {
  it('hands the listing over to where somebody sends it', async () => {
    mountShareMenu({ options: { text: 'Is this for you?' } });

    await userEvent.click(await screen.findByRole('button', { name: 'Share' }));

    const email = await screen.findByRole('link', { name: 'Email' });
    expect(email.getAttribute('href')).toContain(
      `subject=${encodeURIComponent(listing.title)}`,
    );
    expect(email.getAttribute('href')).toContain('Is%20this%20for%20you%3F');
  });

  it('says that the link was copied', async () => {
    const user = userEvent.setup();
    mountShareMenu();
    await user.click(await screen.findByRole('button', { name: 'Share' }));

    await user.click(
      await screen.findByRole('button', { name: 'Copy the link' }),
    );

    expect(await screen.findByText('Link copied')).toBeInstanceOf(HTMLElement);
  });

  function mountShareMenu(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ShareMenuWidget);
  }
});
