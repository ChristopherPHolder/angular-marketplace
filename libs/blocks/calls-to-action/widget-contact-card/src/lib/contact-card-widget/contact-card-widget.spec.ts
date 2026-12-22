import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ContactCardWidget } from '../contact-card-widget/contact-card-widget';

describe(ContactCardWidget, () => {
  it('can be called and written to', async () => {
    mountContactCard({
      options: {
        name: 'Ida Fenwick',
        phone: '+44 20 7946 0000',
        email: 'ida@example.com',
        hours: 'Weekdays from nine to five',
      },
    });

    expect(
      await screen.findByRole('link', { name: '+44 20 7946 0000' }),
    ).toHaveProperty('href', 'tel:+442079460000');
    expect(
      screen.getByRole('link', { name: 'ida@example.com' }),
    ).toHaveProperty('href', 'mailto:ida@example.com');
    expect(screen.getByText('Weekdays from nine to five')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('leaves out what a market didn’t say', async () => {
    mountContactCard();

    expect(await screen.findAllByRole('link')).toHaveLength(1);
  });

  it('says what matters', async () => {
    mountContactCard();

    expect((await screen.findAllByText('Write to us')).length).toBeGreaterThan(
      0,
    );
  });

  function mountContactCard(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ContactCardWidget);
  }
});
