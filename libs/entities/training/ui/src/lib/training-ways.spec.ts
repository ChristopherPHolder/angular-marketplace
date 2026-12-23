import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { trainingMother } from '@marketplace/entities/training/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { TrainingInspector } from './training-inspector/training-inspector';
import { TrainingWays } from './training-ways/training-ways';

describe('ways of looking at trainings', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = trainingMother.list(3);
    const fixture = TestBed.createComponent(TrainingWays, {
      bindings: [inputBinding('trainings', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(TrainingInspector, {
      bindings: [
        inputBinding('training', () => trainingMother.build()),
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
