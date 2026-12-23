import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { subscriptionTitle } from '@marketplace/entities/subscription/model';
import {
  SubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import {
  DunningSeed,
  provideDunningFakes,
} from '@marketplace/recurring/dunning/testing';
import { RecoveryRatePage } from '../recovery-rate-page/recovery-rate-page';

describe(RecoveryRatePage, () => {
  it('shows the newest', async () => {
    openPage({ subscriptions: [subscriptionMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          subscriptionTitle(subscriptionMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ subscriptions: [] });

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
          subscriptionTitle(subscriptionMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Failed renewals/ })
      ).getAttribute('href'),
    ).toBe('/wheels/recurring/dunning');
  });

  function openPage(seed: DunningSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDunningFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SubscriptionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RecoveryRatePage);
    return fake;
  }
});
