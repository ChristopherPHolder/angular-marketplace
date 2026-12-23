import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { abuseReportMother } from '@marketplace/entities/abuse-report/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { AbuseReportInspector } from './abuse-report-inspector/abuse-report-inspector';
import { AbuseReportWays } from './abuse-report-ways/abuse-report-ways';

describe('ways of looking at reports', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = abuseReportMother.list(3);
    const fixture = TestBed.createComponent(AbuseReportWays, {
      bindings: [inputBinding('abuseReports', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(AbuseReportInspector, {
      bindings: [
        inputBinding('abuseReport', () => abuseReportMother.build()),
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
