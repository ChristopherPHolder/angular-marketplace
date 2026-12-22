import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { sourceConnectionMother } from '@marketplace/entities/source-connection/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SourceConnectionCard } from './source-connection-card/source-connection-card';
import { SourceConnectionHeader } from './source-connection-header/source-connection-header';
import { SourceConnectionHoverCard } from './source-connection-hover-card/source-connection-hover-card';
import { SourceConnectionLabel } from './source-connection-label/source-connection-label';
import { SourceConnectionPicker } from './source-connection-picker/source-connection-picker';
import { SourceConnectionRow } from './source-connection-row/source-connection-row';
import { SourceConnectionSkeleton } from './source-connection-skeleton/source-connection-skeleton';
import { SourceConnectionSummary } from './source-connection-summary/source-connection-summary';
import { SourceConnectionTile } from './source-connection-tile/source-connection-tile';

import { provideRouter } from '@angular/router';

describe('the views of a connected source', () => {
  it('shows a card with a link to it', async () => {
    mount(SourceConnectionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Being set up').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', SourceConnectionRow],
    ['tile', SourceConnectionTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(SourceConnectionHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(SourceConnectionLabel);

    expect(await screen.findByText('Being set up')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(SourceConnectionSummary);

    expect(await screen.findAllByText('Comet')).toBeTruthy();
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(SourceConnectionHoverCard);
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
    const sourceConnections = [
      sourceConnectionMother.build({
        id: 'demo:1',
        name: 'Comet',
        status: 'setup',
      }),
      sourceConnectionMother.build({
        id: 'demo:2',
        name: 'Zephyr',
        status: 'setup',
      }),
    ];
    TestBed.createComponent(SourceConnectionPicker, {
      bindings: [
        inputBinding('sourceConnections', () => sourceConnections),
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
    TestBed.createComponent(SourceConnectionSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading connected sources');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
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
