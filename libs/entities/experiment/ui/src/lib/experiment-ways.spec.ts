import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { experimentMother } from '@marketplace/entities/experiment/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ExperimentInspector } from './experiment-inspector/experiment-inspector';
import { ExperimentWays } from './experiment-ways/experiment-ways';

describe('ways of looking at experiments', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = experimentMother.list(3);
    const fixture = TestBed.createComponent(ExperimentWays, {
      bindings: [inputBinding('experiments', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ExperimentInspector, {
      bindings: [
        inputBinding('experiment', () => experimentMother.build()),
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
