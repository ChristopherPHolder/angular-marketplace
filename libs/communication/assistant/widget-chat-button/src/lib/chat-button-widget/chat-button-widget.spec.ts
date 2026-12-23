import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  AssistantSeed,
  provideAssistantFakes,
} from '@marketplace/communication/assistant/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ChatButtonWidget } from '../chat-button-widget/chat-button-widget';

describe(ChatButtonWidget, () => {
  it('leads to the page where it happens', async () => {
    mountChatButton();

    const link = await screen.findByRole('link', { name: 'Ask the assistant' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/communication/assistant');
  });

  it('says what matters', async () => {
    mountChatButton();

    expect(
      (await screen.findAllByRole('link', { name: 'Ask the assistant' }))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountChatButton({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: AssistantSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssistantFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ChatButtonWidget);
  }
});
