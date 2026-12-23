import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { jobMother } from '@marketplace/entities/job/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { JobInspector } from './job-inspector/job-inspector';
import { JobWays } from './job-ways/job-ways';

describe('ways of looking at jobs', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = jobMother.list(3);
    const fixture = TestBed.createComponent(JobWays, {
      bindings: [inputBinding('jobs', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(JobInspector, {
      bindings: [
        inputBinding('job', () => jobMother.build()),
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
