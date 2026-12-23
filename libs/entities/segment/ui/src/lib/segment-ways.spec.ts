import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { segmentMother } from '@marketplace/entities/segment/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SegmentInspector } from './segment-inspector/segment-inspector';
import { SegmentWays } from './segment-ways/segment-ways';

describe('ways of looking at segments', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = segmentMother.list(3);
    const fixture = TestBed.createComponent(SegmentWays, {
      bindings: [inputBinding('segments', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SegmentInspector, {
      bindings: [
        inputBinding('segment', () => segmentMother.build()),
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
