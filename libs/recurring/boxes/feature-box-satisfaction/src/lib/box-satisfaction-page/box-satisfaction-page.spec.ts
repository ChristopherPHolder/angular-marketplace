import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  Subscription,
  subscriptionTitle,
} from '@marketplace/entities/subscription/model';
import {
  SubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import {
  BoxesSeed,
  provideBoxesFakes,
} from '@marketplace/recurring/boxes/testing';
import { BoxSatisfactionPage } from '../box-satisfaction-page/box-satisfaction-page';

describe(BoxSatisfactionPage, () => {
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

  it('counts what is in each state', async () => {
    openPage({
      subscriptions: subscriptionMother.list(3, { status: 'trial' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Trying it')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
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
        await screen.findByRole('link', { name: /Subscription boxes/ })
      ).getAttribute('href'),
    ).toBe('/wheels/recurring/boxes');
  });

  function openPage(seed: BoxesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBoxesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SubscriptionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BoxSatisfactionPage);
    return fake;
  }
});
