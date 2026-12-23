import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AssistantSeed,
  provideAssistantFakes,
} from '@marketplace/communication/assistant/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import { AssistantPage } from '../assistant-page/assistant-page';

describe(AssistantPage, () => {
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

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Try this' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: AssistantSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideAssistantFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(ConversationRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AssistantPage);
    return fake;
  }
});
