import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideMediaFakes } from '@marketplace/listing/media/testing';
import { View360Widget } from '../view360-widget/view360-widget';

const listing = listingMother.build({ id: 'demo:1' });

describe(View360Widget, () => {
  it('turns to the next side', async () => {
    mountView360();
    await screen.findByText('Side 1 of 3');

    await userEvent.click(screen.getByRole('button', { name: 'Turn right' }));

    expect(await screen.findByText('Side 2 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('goes all the way around', async () => {
    mountView360();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Turn left' }),
    );

    expect(await screen.findByText('Side 3 of 3')).toBeInstanceOf(HTMLElement);
  });

  function mountView360(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideMediaFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(View360Widget);
  }
});
