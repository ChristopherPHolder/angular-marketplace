import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { courseMother } from '@marketplace/entities/course/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CourseInspector } from './course-inspector/course-inspector';
import { CourseWays } from './course-ways/course-ways';

describe('ways of looking at courses', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = courseMother.list(3);
    const fixture = TestBed.createComponent(CourseWays, {
      bindings: [inputBinding('courses', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CourseInspector, {
      bindings: [
        inputBinding('course', () => courseMother.build()),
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
