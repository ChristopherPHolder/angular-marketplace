import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  WebhooksSeed,
  provideWebhooksFakes,
} from '@marketplace/developers/webhooks/testing';
import {
  WebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import { FailedWebhooksWidget } from '../failed-webhooks-widget/failed-webhooks-widget';

describe(FailedWebhooksWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFailedWebhooks({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(webhookMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountFailedWebhooks({ label: 'In a tab' });

    await screen.findAllByText(webhookMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Failing webhooks' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFailedWebhooks({
      seed: { webhooks: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every webhook arrives');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFailedWebhooks({ seed: { webhooks: [] } });

    const words = await screen.findByText('Every webhook arrives');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFailedWebhooks({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFailedWebhooks();

    expect(
      (await screen.findAllByText(webhookMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountFailedWebhooks({
    seed = {
      webhooks: webhookMother.list(4, {
        status: 'failing',
        createdAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: WebhooksSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideWebhooksFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(WebhookRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FailedWebhooksWidget);
    return repository;
  }
});
