import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { conversationMother } from '@marketplace/entities/conversation/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ConversationInspector } from './conversation-inspector/conversation-inspector';
import { ConversationWays } from './conversation-ways/conversation-ways';

describe('ways of looking at conversations', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = conversationMother.list(3);
    const fixture = TestBed.createComponent(ConversationWays, {
      bindings: [inputBinding('conversations', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ConversationInspector, {
      bindings: [
        inputBinding('conversation', () => conversationMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
