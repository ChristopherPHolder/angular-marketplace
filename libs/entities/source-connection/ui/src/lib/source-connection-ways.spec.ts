import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { sourceConnectionMother } from '@marketplace/entities/source-connection/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SourceConnectionInspector } from './source-connection-inspector/source-connection-inspector';
import { SourceConnectionWays } from './source-connection-ways/source-connection-ways';

describe('ways of looking at connected sources', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = sourceConnectionMother.list(3);
    const fixture = TestBed.createComponent(SourceConnectionWays, {
      bindings: [inputBinding('sourceConnections', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SourceConnectionInspector, {
      bindings: [
        inputBinding('sourceConnection', () => sourceConnectionMother.build()),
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
