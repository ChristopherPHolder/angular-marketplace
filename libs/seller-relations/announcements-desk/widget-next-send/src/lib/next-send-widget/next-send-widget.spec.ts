import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import {
  AnnouncementsDeskSeed,
  provideAnnouncementsDeskFakes,
} from '@marketplace/seller-relations/announcements-desk/testing';
import { NextSendWidget } from '../next-send-widget/next-send-widget';

describe(NextSendWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNextSend({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(messageTemplateMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountNextSend({ label: 'In a tab' });

    await screen.findAllByText(messageTemplateMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Next to send' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNextSend({
      seed: { messageTemplates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is waiting to go out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextSend({ seed: { messageTemplates: [] } });

    const words = await screen.findByText('Nothing is waiting to go out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextSend({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextSend();

    expect(
      (await screen.findAllByText(messageTemplateMother.list(1)[0].name))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountNextSend({
    seed = {
      messageTemplates: messageTemplateMother.list(4, {
        status: 'review',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AnnouncementsDeskSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAnnouncementsDeskFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MessageTemplateRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextSendWidget);
    return repository;
  }
});
