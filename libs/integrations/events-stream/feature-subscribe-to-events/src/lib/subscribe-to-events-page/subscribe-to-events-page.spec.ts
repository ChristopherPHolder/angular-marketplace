import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { WebhookRepositoryFake } from '@marketplace/entities/webhook/testing';
import { provideEventsStreamFakes } from '@marketplace/integrations/events-stream/testing';
import { SubscribeToEventsPage } from '../subscribe-to-events-page/subscribe-to-events-page';

describe(SubscribeToEventsPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Name: 'Harbour', Address: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Subscribe' }),
    );

    expect(
      await screen.findByText(
        'The subscription is saved. A test event follows.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(WebhookRepositoryFake).getWebhooks()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Subscribe' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(WebhookRepositoryFake).getWebhooks()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(WebhookRepositoryFake).refuse(503);
    await fillInForm({ Name: 'Harbour', Address: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Subscribe' }),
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
        provideEventsStreamFakes({ webhooks: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(SubscribeToEventsPage);
  }
});
