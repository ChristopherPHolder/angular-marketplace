import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideWebhooksFakes } from '@marketplace/developers/webhooks/testing';
import { WebhookRepositoryFake } from '@marketplace/entities/webhook/testing';
import { AddAWebhookPage } from '../add-a-webhook-page/add-a-webhook-page';

describe(AddAWebhookPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Name: 'Harbour', Address: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      await screen.findByText(
        'It is added. Send a test to see that it arrives.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(WebhookRepositoryFake).getWebhooks()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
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
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideWebhooksFakes({ webhooks: [] }), provideRouter([])],
    });
    TestBed.createComponent(AddAWebhookPage);
  }
});
