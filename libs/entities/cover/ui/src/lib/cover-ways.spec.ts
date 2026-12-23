import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { coverMother } from '@marketplace/entities/cover/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CoverInspector } from './cover-inspector/cover-inspector';
import { CoverWays } from './cover-ways/cover-ways';

describe('ways of looking at covers', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = coverMother.list(3);
    const fixture = TestBed.createComponent(CoverWays, {
      bindings: [inputBinding('covers', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CoverInspector, {
      bindings: [
        inputBinding('cover', () => coverMother.build()),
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
