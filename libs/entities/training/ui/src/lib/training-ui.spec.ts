import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { trainingMother } from '@marketplace/entities/training/testing';
import { screen } from '@testing-library/dom';
import { TrainingCard } from './training-card/training-card';
import { TrainingLabel } from './training-label/training-label';
import { TrainingRow } from './training-row/training-row';
import { provideRouter } from '@angular/router';

describe('the views of a training', () => {
  it('shows a card with a link to it', async () => {
    mount(TrainingCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('To do').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', TrainingRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(TrainingLabel);

    expect(await screen.findByText('To do')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const training = trainingMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'open' },

    dueAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('training', () => training)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
