import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { sourceConnectionMother } from '@marketplace/entities/source-connection/testing';
import { screen } from '@testing-library/dom';
import { SourceConnectionCard } from './source-connection-card/source-connection-card';
import { SourceConnectionLabel } from './source-connection-label/source-connection-label';
import { SourceConnectionRow } from './source-connection-row/source-connection-row';
import { provideRouter } from '@angular/router';

describe('the views of a connected source', () => {
  it('shows a card with a link to it', async () => {
    mount(SourceConnectionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Being set up').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', SourceConnectionRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(SourceConnectionLabel);

    expect(await screen.findByText('Being set up')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const sourceConnection = sourceConnectionMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'setup' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('sourceConnection', () => sourceConnection),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
