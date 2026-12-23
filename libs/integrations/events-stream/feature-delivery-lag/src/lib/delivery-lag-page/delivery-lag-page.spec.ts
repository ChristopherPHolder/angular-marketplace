import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { webhookTitle } from '@marketplace/entities/webhook/model';
import {
  WebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import {
  EventsStreamSeed,
  provideEventsStreamFakes,
} from '@marketplace/integrations/events-stream/testing';
import { DeliveryLagPage } from '../delivery-lag-page/delivery-lag-page';

describe(DeliveryLagPage, () => {
  it('shows the newest', async () => {
    openPage({ webhooks: [webhookMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          webhookTitle(webhookMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ webhooks: webhookMother.list(3, { status: 'active' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Active')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ webhooks: [] });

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
      (await screen.findAllByText(webhookTitle(webhookMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Event types/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/integrations/events-stream');
  });

  function openPage(seed: EventsStreamSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideEventsStreamFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(WebhookRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DeliveryLagPage);
    return fake;
  }
});
