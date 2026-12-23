import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { guideMother } from '@marketplace/entities/guide/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { GuideInspector } from './guide-inspector/guide-inspector';
import { GuideWays } from './guide-ways/guide-ways';

describe('ways of looking at guides', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = guideMother.list(3);
    const fixture = TestBed.createComponent(GuideWays, {
      bindings: [inputBinding('guides', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(11);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(GuideInspector, {
      bindings: [
        inputBinding('guide', () => guideMother.build()),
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
