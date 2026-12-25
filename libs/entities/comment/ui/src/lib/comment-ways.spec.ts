import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { commentMother } from '@marketplace/entities/comment/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CommentInspector } from './comment-inspector/comment-inspector';
import { CommentWays } from './comment-ways/comment-ways';

describe('ways of looking at comments', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = commentMother.list(3);
    const fixture = TestBed.createComponent(CommentWays, {
      bindings: [inputBinding('comments', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(6);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CommentInspector, {
      bindings: [
        inputBinding('comment', () => commentMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(3);
  });
});
