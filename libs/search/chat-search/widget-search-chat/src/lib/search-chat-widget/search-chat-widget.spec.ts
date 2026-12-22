import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ChatSearchSeed,
  provideChatSearchFakes,
} from '@marketplace/search/chat-search/testing';
import { SearchChatOptions } from '../search-chat-options';
import { SearchChatSettings } from '../search-chat-settings/search-chat-settings';
import { SearchChatWidget } from '../search-chat-widget/search-chat-widget';

describe(SearchChatWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountSearchChat();
    await screen.findByLabelText(/^What is it for\?/);

    await fillInForm({ 'What is it for?': 'Is it still for sale?' });
    await userEvent.click(screen.getByRole('button', { name: 'Ask' }));

    expect(
      await screen.findByText(
        'We are looking. The answer is in your messages in a moment',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends nothing before it has what it needs', async () => {
    mountSearchChat();

    await userEvent.click(await screen.findByRole('button', { name: 'Ask' }));

    expect(
      await screen.findByLabelText(/^What is it for\?/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.queryByText(
        'We are looking. The answer is in your messages in a moment',
      ),
    ).toBeNull();
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountSearchChat({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ChatSearchSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideChatSearchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(SearchChatWidget);
  }

  function mountSettings(options: Partial<SearchChatOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SearchChatOptions>) => void>();
    TestBed.createComponent(SearchChatSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
