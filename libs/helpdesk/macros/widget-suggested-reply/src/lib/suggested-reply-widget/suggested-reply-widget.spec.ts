import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { messageTemplateTitle } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import {
  MacrosSeed,
  provideMacrosFakes,
} from '@marketplace/helpdesk/macros/testing';
import { SuggestedReplyWidget } from '../suggested-reply-widget/suggested-reply-widget';

const messageTemplate = messageTemplateMother.build({
  id: 'demo:1',
  status: 'active',
});

describe(SuggestedReplyWidget, () => {
  it('leads to all about it', async () => {
    mountSuggestedReply();

    const link = await screen.findByRole('link', {
      name: 'Open a reply worth using',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/helpdesk/macros');
  });

  it('disappears when there is nothing to show', async () => {
    mountSuggestedReply({
      seed: { messageTemplates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No replies are written');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSuggestedReply({ seed: { messageTemplates: [] } });

    const words = await screen.findByText('No replies are written');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSuggestedReply({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSuggestedReply();

    expect(
      (await screen.findAllByText(messageTemplateTitle(messageTemplate)))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountSuggestedReply({
    seed = { messageTemplates: [messageTemplate] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MacrosSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMacrosFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MessageTemplateRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SuggestedReplyWidget);
    return repository;
  }
});
