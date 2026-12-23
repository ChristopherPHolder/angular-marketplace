import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ticketMother } from '@marketplace/entities/ticket/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { TicketInspector } from './ticket-inspector/ticket-inspector';
import { TicketWays } from './ticket-ways/ticket-ways';

describe('ways of looking at tickets', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = ticketMother.list(3);
    const fixture = TestBed.createComponent(TicketWays, {
      bindings: [inputBinding('tickets', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(TicketInspector, {
      bindings: [
        inputBinding('ticket', () => ticketMother.build()),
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
