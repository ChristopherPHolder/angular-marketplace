import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import {
  NegotiationsSeed,
  provideNegotiationsFakes,
} from '@marketplace/quoting/negotiations/testing';
import { NegotiationsPage } from '../negotiations-page/negotiations-page';

describe(NegotiationsPage, () => {
  it('shows what there is', async () => {
    const conversations = conversationMother.list(3, {});
    await openPage({ conversations });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Negotiations' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(conversationTitle(conversations[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      conversations: [
        conversationMother.build({ id: 'demo:1', subject: 'Lantern' }),
        conversationMother.build({ id: 'demo:2', subject: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { conversations: conversationMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const conversations = conversationMother.list(1, {});
    await openPage({ conversations }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ConversationRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(conversationTitle(conversations[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = conversationMother.list(2);
    await openPage(
      {
        conversations: [
          { ...first, status: 'open' },
          { ...second, status: 'archived' },
        ],
      },
      '?status=archived',
    );

    expect(
      (await screen.findAllByText(conversationTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(conversationTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: NegotiationsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideNegotiationsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: NegotiationsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ConversationRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
