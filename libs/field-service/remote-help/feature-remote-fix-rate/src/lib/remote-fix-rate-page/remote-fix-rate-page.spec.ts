import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import {
  RemoteHelpSeed,
  provideRemoteHelpFakes,
} from '@marketplace/field-service/remote-help/testing';
import { RemoteFixRatePage } from '../remote-fix-rate-page/remote-fix-rate-page';

describe(RemoteFixRatePage, () => {
  it('shows the newest', async () => {
    openPage({ conversations: [conversationMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          conversationTitle(conversationMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ conversations: conversationMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Open')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ conversations: [] });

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
      (
        await screen.findAllByText(
          conversationTitle(conversationMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Remote sessions/ })
      ).getAttribute('href'),
    ).toBe('/wheels/field-service/remote-help');
  });

  function openPage(seed: RemoteHelpSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRemoteHelpFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ConversationRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RemoteFixRatePage);
    return fake;
  }
});
