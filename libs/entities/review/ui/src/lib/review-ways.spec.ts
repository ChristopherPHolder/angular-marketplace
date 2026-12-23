import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { reviewMother } from '@marketplace/entities/review/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ReviewInspector } from './review-inspector/review-inspector';
import { ReviewWays } from './review-ways/review-ways';

describe('ways of looking at reviews', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = reviewMother.list(3);
    const fixture = TestBed.createComponent(ReviewWays, {
      bindings: [inputBinding('reviews', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ReviewInspector, {
      bindings: [
        inputBinding('review', () => reviewMother.build()),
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
