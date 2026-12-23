import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { messageTemplateMother } from '@marketplace/entities/message-template/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { MessageTemplateInspector } from './message-template-inspector/message-template-inspector';
import { MessageTemplateWays } from './message-template-ways/message-template-ways';

describe('ways of looking at messages', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = messageTemplateMother.list(3);
    const fixture = TestBed.createComponent(MessageTemplateWays, {
      bindings: [inputBinding('messageTemplates', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(MessageTemplateInspector, {
      bindings: [
        inputBinding('messageTemplate', () => messageTemplateMother.build()),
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
