import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import {
  RemoteHelpSeed,
  provideRemoteHelpFakes,
} from '@marketplace/field-service/remote-help/testing';
import { WaitingCustomersWidget } from '../waiting-customers-widget/waiting-customers-widget';

describe(WaitingCustomersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountWaitingCustomers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(conversationMother.list(4).map((one) => one.subject)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountWaitingCustomers({ label: 'In a tab' });

    await screen.findAllByText(conversationMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Waiting customers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountWaitingCustomers({
      seed: { conversations: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody is waiting');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWaitingCustomers({ seed: { conversations: [] } });

    const words = await screen.findByText('Nobody is waiting');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWaitingCustomers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWaitingCustomers();

    expect(
      (await screen.findAllByText(conversationMother.list(1)[0].subject))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountWaitingCustomers({
    seed = {
      conversations: conversationMother.list(4, {
        status: 'open',
        lastMessageAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RemoteHelpSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRemoteHelpFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ConversationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WaitingCustomersWidget);
    return repository;
  }
});
