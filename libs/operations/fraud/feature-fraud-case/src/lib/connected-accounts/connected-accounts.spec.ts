import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Connections } from '@marketplace/operations/fraud/util';
import { ConnectedAccounts } from './connected-accounts';

const NIA = { id: 'demo:1', name: 'Nia Holt', isBlocked: false };
const OTTO = { id: 'demo:2', name: 'Otto Lind', isBlocked: true };

describe(ConnectedAccounts, () => {
  it('says in words who shares what', () => {
    show({
      accounts: [NIA, OTTO],
      things: [{ id: 'card', kind: 'means', name: 'Card ending in 4207' }],
      links: [
        { accountId: NIA.id, thingId: 'card' },
        { accountId: OTTO.id, thingId: 'card' },
      ],
    });

    const line = within(screen.getByRole('list')).getByRole('listitem');
    const [, otto] = within(line).getAllByRole('link');

    expect(line.textContent).toContain('Card ending in 4207');
    expect(line.textContent).toContain('(blocked)');
    expect(otto.getAttribute('href')).toBe(
      '/wheels/operations/fraud/fraud-case/demo:2',
    );
    expect(
      screen.getByRole('group', { name: 'Connected accounts' }),
    ).toBeTruthy();
  });

  it('draws nothing when there is nobody else', () => {
    show({ accounts: [NIA], things: [], links: [] });

    expect(screen.queryByRole('group')).toBeNull();
    expect(screen.getByText(/Nobody else/)).toBeTruthy();
  });

  function show(connections: Connections): void {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(ConnectedAccounts, {
      bindings: [inputBinding('connections', () => connections)],
    });
    TestBed.tick();
  }
});
