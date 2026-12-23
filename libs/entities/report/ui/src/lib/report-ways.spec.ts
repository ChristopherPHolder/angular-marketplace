import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { reportMother } from '@marketplace/entities/report/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ReportInspector } from './report-inspector/report-inspector';
import { ReportWays } from './report-ways/report-ways';

describe('ways of looking at reports', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = reportMother.list(3);
    const fixture = TestBed.createComponent(ReportWays, {
      bindings: [inputBinding('reports', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ReportInspector, {
      bindings: [
        inputBinding('report', () => reportMother.build()),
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
