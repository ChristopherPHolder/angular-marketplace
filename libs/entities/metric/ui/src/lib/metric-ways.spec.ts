import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { metricMother } from '@marketplace/entities/metric/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { MetricInspector } from './metric-inspector/metric-inspector';
import { MetricWays } from './metric-ways/metric-ways';

describe('ways of looking at numbers', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = metricMother.list(3);
    const fixture = TestBed.createComponent(MetricWays, {
      bindings: [inputBinding('metrics', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(MetricInspector, {
      bindings: [
        inputBinding('metric', () => metricMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });
});
