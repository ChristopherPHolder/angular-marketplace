import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { experimentMother } from '@marketplace/entities/experiment/testing';
import { screen } from '@testing-library/dom';
import { ExperimentCard } from './experiment-card/experiment-card';
import { ExperimentHighlight } from './experiment-highlight/experiment-highlight';
import { ExperimentLabel } from './experiment-label/experiment-label';
import { ExperimentRow } from './experiment-row/experiment-row';
import { ExperimentTile } from './experiment-tile/experiment-tile';
import { provideRouter } from '@angular/router';

describe('the views of an experiment', () => {
  it('shows a card with a link to it', async () => {
    mount(ExperimentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ExperimentRow],
    ['tile', ExperimentTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ExperimentLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const experiment = experimentMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('experiment', () => experiment)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
