import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { PressContactWidget } from './press-contact-widget';

describe(PressContactWidget, () => {
  it('can be called and written to', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(),
        provideWidget({
          options: {
            people: [
              {
                name: 'Juno Hale',
                phone: '+00 555 0190',
                email: 'juno@mail.invalid',
              },
            ],
          },
        }),
      ],
    });
    TestBed.createComponent(PressContactWidget);

    expect(
      await screen.findByRole('link', { name: '+00 555 0190' }),
    ).toHaveProperty('href', 'tel:+005550190');
    expect(
      screen.getByRole('link', { name: 'juno@mail.invalid' }),
    ).toHaveProperty('href', 'mailto:juno@mail.invalid');
  });
});
