import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { projectMother } from '@marketplace/entities/project/testing';
import { screen } from '@testing-library/dom';
import { ProjectCard } from './project-card/project-card';
import { ProjectHighlight } from './project-highlight/project-highlight';
import { ProjectLabel } from './project-label/project-label';
import { ProjectRow } from './project-row/project-row';
import { ProjectTile } from './project-tile/project-tile';
import { provideRouter } from '@angular/router';

describe('the views of a project', () => {
  it('shows a card with a link to it', async () => {
    mount(ProjectCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ProjectRow],
    ['tile', ProjectTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ProjectLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const project = projectMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'planned' },

    budget: { amount: 120, currency: 'EUR' },
    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('project', () => project)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
