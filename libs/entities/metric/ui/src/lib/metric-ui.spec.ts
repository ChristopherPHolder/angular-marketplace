import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { metricMother } from '@marketplace/entities/metric/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MetricCard } from './metric-card/metric-card';
import { MetricHeader } from './metric-header/metric-header';
import { MetricHoverCard } from './metric-hover-card/metric-hover-card';
import { MetricPicker } from './metric-picker/metric-picker';
import { MetricRow } from './metric-row/metric-row';
import { MetricSkeleton } from './metric-skeleton/metric-skeleton';
import { MetricSummary } from './metric-summary/metric-summary';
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

  it('is the heading of its page', async () => {
    mount(MetricHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(MetricSummary);

    expect((await screen.findAllByText('Measured')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(MetricHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const metrics = [
      metricMother.build({ id: 'demo:1', label: 'Comet' }),
      metricMother.build({ id: 'demo:2', label: 'Zephyr' }),
    ];
    TestBed.createComponent(MetricPicker, {
      bindings: [
        inputBinding('metrics', () => metrics),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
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
