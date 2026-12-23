import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { clientMother } from '@marketplace/entities/client/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ClientInspector } from './client-inspector/client-inspector';
import { ClientWays } from './client-ways/client-ways';

describe('ways of looking at clients', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = clientMother.list(3);
    const fixture = TestBed.createComponent(ClientWays, {
      bindings: [inputBinding('clients', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(11);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ClientInspector, {
      bindings: [
        inputBinding('client', () => clientMother.build()),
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
