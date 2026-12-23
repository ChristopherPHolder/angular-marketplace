import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { notificationTitle } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import {
  RenewalsDeskSeed,
  provideRenewalsDeskFakes,
} from '@marketplace/insurance/renewals-desk/testing';
import { RenewalOutcomesPage } from '../renewal-outcomes-page/renewal-outcomes-page';

describe(RenewalOutcomesPage, () => {
  it('shows the newest', async () => {
    openPage({ notifications: [notificationMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          notificationTitle(notificationMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ notifications: [] });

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
      (
        await screen.findAllByText(
          notificationTitle(notificationMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Covers due/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/insurance/renewals-desk');
  });

  function openPage(seed: RenewalsDeskSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRenewalsDeskFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(NotificationRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RenewalOutcomesPage);
    return fake;
  }
});
