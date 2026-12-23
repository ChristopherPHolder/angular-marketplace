import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { courseProgressMother } from '@marketplace/entities/course-progress/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CourseProgressInspector } from './course-progress-inspector/course-progress-inspector';
import { CourseProgressWays } from './course-progress-ways/course-progress-ways';

describe('ways of looking at progress in courses', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = courseProgressMother.list(3);
    const fixture = TestBed.createComponent(CourseProgressWays, {
      bindings: [inputBinding('courseProgresses', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CourseProgressInspector, {
      bindings: [
        inputBinding('courseProgress', () => courseProgressMother.build()),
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
