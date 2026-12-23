import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { formAnswerMother } from '@marketplace/entities/form-answer/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { FormAnswerInspector } from './form-answer-inspector/form-answer-inspector';
import { FormAnswerWays } from './form-answer-ways/form-answer-ways';

describe('ways of looking at answers', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = formAnswerMother.list(3);
    const fixture = TestBed.createComponent(FormAnswerWays, {
      bindings: [inputBinding('formAnswers', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(FormAnswerInspector, {
      bindings: [
        inputBinding('formAnswer', () => formAnswerMother.build()),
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
