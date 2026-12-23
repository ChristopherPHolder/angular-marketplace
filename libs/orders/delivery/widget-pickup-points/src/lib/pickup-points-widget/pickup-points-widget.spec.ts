import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { PickupPointsWidget } from '../pickup-points-widget/pickup-points-widget';

describe(PickupPointsWidget, () => {
  it('names the place beside the map', async () => {
    mountPickupPoints();

    expect(
      (await screen.findAllByText('Harlow Station')).length,
    ).toBeGreaterThan(0);
  });

  it('marks on the map what somebody picks in the list', async () => {
    mountPickupPoints();
    const [place] = await within(await screen.findByRole('list')).findAllByRole(
      'button',
    );

    await userEvent.click(place);

    await expect.poll(() => place.getAttribute('aria-pressed')).toBe('true');
  });

  function mountPickupPoints(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PickupPointsWidget);
  }
});
