import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { questionMother } from '@marketplace/entities/question/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { QuestionInspector } from './question-inspector/question-inspector';
import { QuestionWays } from './question-ways/question-ways';

describe('ways of looking at questions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = questionMother.list(3);
    const fixture = TestBed.createComponent(QuestionWays, {
      bindings: [inputBinding('questions', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(QuestionInspector, {
      bindings: [
        inputBinding('question', () => questionMother.build()),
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
