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
  AccountContactsSeed,
  provideAccountContactsFakes,
} from '@marketplace/organization/account-contacts/testing';
import { RelationshipOverviewPage } from '../relationship-overview-page/relationship-overview-page';

describe(RelationshipOverviewPage, () => {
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
        await screen.findByRole('link', { name: /Account contacts/ })
      ).getAttribute('href'),
    ).toBe('/wheels/organization/account-contacts');
  });

  function openPage(seed: AccountContactsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAccountContactsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ConversationRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RelationshipOverviewPage);
    return fake;
  }
});
