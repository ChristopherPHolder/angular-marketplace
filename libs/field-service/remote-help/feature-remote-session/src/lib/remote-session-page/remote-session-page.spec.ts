import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  ConversationStatus,
  conversationTitle,
} from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import { provideRemoteHelpFakes } from '@marketplace/field-service/remote-help/testing';
import { RemoteSessionPage } from '../remote-session-page/remote-session-page';

describe(RemoteSessionPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(conversationTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(conversationTitle(ONE));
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
      (await screen.findAllByText(conversationTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('leaves the record of it to those who work with it', async () => {
    openPage();

    await screen.findAllByText(conversationTitle(ONE));
    expect(screen.queryByText('Unread')).toBeNull();
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'open' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Archive' }),
    );

    await expect
      .poll(() => fake.getConversations())
      .toMatchObject([{ status: 'archived' }]);
  });

  const ONE = conversationMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: ConversationStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRemoteHelpFakes({ conversations: [{ ...ONE, status }] }),
        provideApiClientFake(),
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
    TestBed.createComponent(RemoteSessionPage);
    return fake;
  }
});
