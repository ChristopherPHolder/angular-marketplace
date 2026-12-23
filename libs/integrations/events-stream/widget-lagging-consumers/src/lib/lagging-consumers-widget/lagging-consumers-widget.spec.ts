import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  WebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import {
  EventsStreamSeed,
  provideEventsStreamFakes,
} from '@marketplace/integrations/events-stream/testing';
import { LaggingConsumersWidget } from '../lagging-consumers-widget/lagging-consumers-widget';

describe(LaggingConsumersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLaggingConsumers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(webhookMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLaggingConsumers({ label: 'In a tab' });

    await screen.findAllByText(webhookMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Lagging consumers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLaggingConsumers({
      seed: { webhooks: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every receiver keeps up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLaggingConsumers({ seed: { webhooks: [] } });

    const words = await screen.findByText('Every receiver keeps up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLaggingConsumers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLaggingConsumers();

    expect(
      (await screen.findAllByText(webhookMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountLaggingConsumers({
    seed = { webhooks: webhookMother.list(4, { status: 'paused' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EventsStreamSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEventsStreamFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(WebhookRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LaggingConsumersWidget);
    return repository;
  }
});
