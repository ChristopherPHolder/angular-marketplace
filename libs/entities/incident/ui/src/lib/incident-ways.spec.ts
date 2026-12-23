import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { incidentMother } from '@marketplace/entities/incident/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { IncidentInspector } from './incident-inspector/incident-inspector';
import { IncidentWays } from './incident-ways/incident-ways';

describe('ways of looking at incidents', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = incidentMother.list(3);
    const fixture = TestBed.createComponent(IncidentWays, {
      bindings: [inputBinding('incidents', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(IncidentInspector, {
      bindings: [
        inputBinding('incident', () => incidentMother.build()),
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
