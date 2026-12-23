import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { repairMother } from '@marketplace/entities/repair/testing';
import { screen } from '@testing-library/dom';
import { RepairCard } from './repair-card/repair-card';
import { RepairLabel } from './repair-label/repair-label';
import { RepairRow } from './repair-row/repair-row';
import { provideRouter } from '@angular/router';

describe('the views of a repair', () => {
  it('shows a card with a link to it', async () => {
    mount(RepairCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Received').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', RepairRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(RepairLabel);

    expect(await screen.findByText('Received')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const repair = repairMother.build({
    ...{ id: 'demo:1', fault: 'Comet', status: 'received' },

    receivedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('repair', () => repair)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
