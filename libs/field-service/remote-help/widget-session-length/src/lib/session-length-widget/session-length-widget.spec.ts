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
import { SessionLengthWidget } from '../session-length-widget/session-length-widget';

describe(SessionLengthWidget, () => {
  it('names the groups and what they come to', async () => {
    mountSessionLength();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountSessionLength({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountSessionLength({
      seed: { conversations: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There were no sessions');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSessionLength({ seed: { conversations: [] } });

    const words = await screen.findByText('There were no sessions');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSessionLength({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSessionLength({
    seed = { conversations: conversationMother.list(4) },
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
    TestBed.createComponent(SessionLengthWidget);
    return repository;
  }
});
