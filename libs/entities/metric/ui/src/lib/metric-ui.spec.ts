import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { metricMother } from '@marketplace/entities/metric/testing';
import { screen } from '@testing-library/dom';
import { MetricCard } from './metric-card/metric-card';
import { MetricLabel } from './metric-label/metric-label';
import { MetricRow } from './metric-row/metric-row';
import { MetricSkeleton } from './metric-skeleton/metric-skeleton';
import { MetricTile } from './metric-tile/metric-tile';
import { provideRouter } from '@angular/router';

describe('the views of a number', () => {
  it('shows a card with a link to it', async () => {
    mount(MetricCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
  });

  it.each<[string, Type<unknown>]>([
    ['row', MetricRow],
    ['tile', MetricTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says what it is in a line of text', async () => {
    mount(MetricLabel, 'somewhere');

    expect(await screen.findByText('Comet')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(MetricSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading numbers');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const metric = metricMother.build({
    ...{ id: 'demo:1', label: 'Comet' },

    measuredAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('metric', () => metric)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
