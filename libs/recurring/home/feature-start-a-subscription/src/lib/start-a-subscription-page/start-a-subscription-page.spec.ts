import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SubscriptionRepositoryFake } from '@marketplace/entities/subscription/testing';
import { provideHomeFakes } from '@marketplace/recurring/home/testing';
import { StartASubscriptionPage } from '../start-a-subscription-page/start-a-subscription-page';

describe(StartASubscriptionPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Price: 5,
      Paid: 'Monthly',
      'How many': 5,
      'Next payment': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start it' }),
    );

    expect(
      await screen.findByText(
        'The subscription is active from its start date.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(SubscriptionRepositoryFake).getSubscriptions(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Start it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(
      TestBed.inject(SubscriptionRepositoryFake).getSubscriptions(),
    ).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(SubscriptionRepositoryFake).refuse(503);
    await fillInForm({
      Price: 5,
      Paid: 'Monthly',
      'How many': 5,
      'Next payment': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ subscriptions: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(StartASubscriptionPage);
  }
});
