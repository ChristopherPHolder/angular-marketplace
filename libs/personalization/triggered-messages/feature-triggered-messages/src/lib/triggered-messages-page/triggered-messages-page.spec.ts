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
import { messageTemplateTitle } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import {
  TriggeredMessagesSeed,
  provideTriggeredMessagesFakes,
} from '@marketplace/personalization/triggered-messages/testing';
import { TriggeredMessagesPage } from '../triggered-messages-page/triggered-messages-page';

describe(TriggeredMessagesPage, () => {
  it('shows what there is', async () => {
    const messageTemplates = messageTemplateMother.list(3, {});
    await openPage({ messageTemplates });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Triggered messages',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(messageTemplateTitle(messageTemplates[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      messageTemplates: [
        messageTemplateMother.build({ id: 'demo:1', name: 'Lantern' }),
        messageTemplateMother.build({ id: 'demo:2', name: 'Compass' }),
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
      { messageTemplates: messageTemplateMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const messageTemplates = messageTemplateMother.list(1, {});
    await openPage({ messageTemplates }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(MessageTemplateRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(messageTemplateTitle(messageTemplates[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      messageTemplates: messageTemplateMother.list(2, { status: 'draft' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for review (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(MessageTemplateRepositoryFake)
          .getMessageTemplates()
          .map(({ status }) => status),
      )
      .toEqual(['review', 'review']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = messageTemplateMother.list(2);
    await openPage(
      {
        messageTemplates: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(messageTemplateTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(messageTemplateTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: TriggeredMessagesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideTriggeredMessagesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: TriggeredMessagesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(MessageTemplateRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
