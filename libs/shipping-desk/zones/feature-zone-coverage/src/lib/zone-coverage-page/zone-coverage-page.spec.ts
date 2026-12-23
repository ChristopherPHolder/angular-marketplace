import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rateCardTitle } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import {
  ZonesSeed,
  provideZonesFakes,
} from '@marketplace/shipping-desk/zones/testing';
import { ZoneCoveragePage } from '../zone-coverage-page/zone-coverage-page';

describe(ZoneCoveragePage, () => {
  it('shows the newest', async () => {
    openPage({ rateCards: [rateCardMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          rateCardTitle(rateCardMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ rateCards: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(rateCardTitle(rateCardMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Shipping zones/ })
      ).getAttribute('href'),
    ).toBe('/wheels/shipping-desk/zones');
  });

  function openPage(seed: ZonesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideZonesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RateCardRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ZoneCoveragePage);
    return fake;
  }
});
