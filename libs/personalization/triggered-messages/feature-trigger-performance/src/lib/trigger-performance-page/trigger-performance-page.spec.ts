import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { messageTemplateTitle } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import {
  TriggeredMessagesSeed,
  provideTriggeredMessagesFakes,
} from '@marketplace/personalization/triggered-messages/testing';
import { TriggerPerformancePage } from '../trigger-performance-page/trigger-performance-page';

describe(TriggerPerformancePage, () => {
  it('shows the newest', async () => {
    openPage({
      messageTemplates: [messageTemplateMother.build({ id: 'demo:3' })],
    });

    expect(
      (
        await screen.findAllByText(
          messageTemplateTitle(messageTemplateMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      messageTemplates: messageTemplateMother.list(3, { status: 'draft' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ messageTemplates: [] });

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
          messageTemplateTitle(messageTemplateMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Triggered messages/ })
      ).getAttribute('href'),
    ).toBe('/wheels/personalization/triggered-messages');
  });

  function openPage(seed: TriggeredMessagesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTriggeredMessagesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(MessageTemplateRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TriggerPerformancePage);
    return fake;
  }
});
