import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { absenceMother } from '@marketplace/entities/absence/testing';
import { screen } from '@testing-library/dom';
import { AbsenceCard } from './absence-card/absence-card';
import { AbsenceLabel } from './absence-label/absence-label';
import { AbsenceRow } from './absence-row/absence-row';
import { provideRouter } from '@angular/router';

describe('the views of an absence', () => {
  it('shows a card with a link to it', async () => {
    mount(AbsenceCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Asked for').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', AbsenceRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(AbsenceLabel);

    expect(await screen.findByText('Asked for')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const absence = absenceMother.build({
    ...{ id: 'demo:1', summary: 'Comet', status: 'asked' },

    from: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('absence', () => absence)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
