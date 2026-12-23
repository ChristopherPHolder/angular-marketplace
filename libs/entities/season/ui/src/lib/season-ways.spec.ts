import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { seasonMother } from '@marketplace/entities/season/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SeasonInspector } from './season-inspector/season-inspector';
import { SeasonWays } from './season-ways/season-ways';

describe('ways of looking at season tickets', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = seasonMother.list(3);
    const fixture = TestBed.createComponent(SeasonWays, {
      bindings: [inputBinding('seasons', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SeasonInspector, {
      bindings: [
        inputBinding('season', () => seasonMother.build()),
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
