import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { provideMessagesFakes } from '@marketplace/communication/messages/testing';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  CONVERSATION_KIND,
  ConversationGuest,
  ConversationStatus,
} from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { ConversationPage } from '../conversation-page/conversation-page';

describe(ConversationPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(CONVERSATION_KIND.titleOf(ONE))).length,
    ).toBeGreaterThan(0);
    await expect
      .poll(() => document.title)
      .toContain(CONVERSATION_KIND.titleOf(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(CONVERSATION_KIND.titleOf(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('leaves the record of it to those who work with it', async () => {
    openPage();

    await screen.findAllByText(CONVERSATION_KIND.titleOf(ONE));
    expect(screen.queryByText('Unread')).toBeNull();
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'open' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Archive' }),
    );

    await expect.poll(() => fake.all()).toMatchObject([{ status: 'archived' }]);
  });

  it('says how to answer somebody without an account', async () => {
    openPage({ guest: { name: 'Rune', email: 'rune@mail.invalid' } });

    const address = await screen.findByRole('link', {
      name: 'rune@mail.invalid',
    });
    expect(address.getAttribute('href')).toBe('mailto:rune@mail.invalid');
  });

  const ONE = conversationMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
    guest,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: ConversationStatus;
    readonly guest?: ConversationGuest;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMessagesFakes({ conversations: [{ ...ONE, status, guest }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(ConversationRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ConversationPage);
    return fake;
  }
});
