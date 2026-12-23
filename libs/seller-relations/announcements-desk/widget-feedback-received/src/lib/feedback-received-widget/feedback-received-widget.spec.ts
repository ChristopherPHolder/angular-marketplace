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
import { FeedbackReceivedWidget } from '../feedback-received-widget/feedback-received-widget';

describe(FeedbackReceivedWidget, () => {
  it('names the groups and what they come to', async () => {
    mountFeedbackReceived();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountFeedbackReceived({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountFeedbackReceived({
      seed: { messageTemplates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was sent yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFeedbackReceived({ seed: { messageTemplates: [] } });

    const words = await screen.findByText('Nothing was sent yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFeedbackReceived({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountFeedbackReceived({
    seed = { messageTemplates: messageTemplateMother.list(4) },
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
    TestBed.createComponent(FeedbackReceivedWidget);
    return repository;
  }
});
