import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { jobApplicationMother } from '@marketplace/entities/job-application/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { JobApplicationInspector } from './job-application-inspector/job-application-inspector';
import { JobApplicationWays } from './job-application-ways/job-application-ways';

describe('ways of looking at applicants', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = jobApplicationMother.list(3);
    const fixture = TestBed.createComponent(JobApplicationWays, {
      bindings: [inputBinding('jobApplications', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(JobApplicationInspector, {
      bindings: [
        inputBinding('jobApplication', () => jobApplicationMother.build()),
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
