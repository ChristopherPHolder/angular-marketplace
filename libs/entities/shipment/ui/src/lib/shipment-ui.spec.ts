import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { shipmentMother } from '@marketplace/entities/shipment/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ShipmentCard } from './shipment-card/shipment-card';
import { ShipmentHeader } from './shipment-header/shipment-header';
import { ShipmentHoverCard } from './shipment-hover-card/shipment-hover-card';
import { ShipmentLabel } from './shipment-label/shipment-label';
import { ShipmentPicker } from './shipment-picker/shipment-picker';
import { ShipmentRow } from './shipment-row/shipment-row';
import { ShipmentSkeleton } from './shipment-skeleton/shipment-skeleton';
import { ShipmentSummary } from './shipment-summary/shipment-summary';
import { ShipmentTile } from './shipment-tile/shipment-tile';

import { provideRouter } from '@angular/router';

describe('the views of a delivery', () => {
  it('shows a card with a link to it', async () => {
    mount(ShipmentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Being prepared').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ShipmentRow],
    ['tile', ShipmentTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(ShipmentHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(ShipmentLabel);

    expect(await screen.findByText('Being prepared')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(ShipmentSummary);

    expect(await screen.findAllByText('Comet')).toBeTruthy();
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(ShipmentHoverCard);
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
    const shipments = [
      shipmentMother.build({
        id: 'demo:1',
        trackingNumber: 'Comet',
        status: 'preparing',
      }),
      shipmentMother.build({
        id: 'demo:2',
        trackingNumber: 'Zephyr',
        status: 'preparing',
      }),
    ];
    TestBed.createComponent(ShipmentPicker, {
      bindings: [
        inputBinding('shipments', () => shipments),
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
    TestBed.createComponent(ShipmentSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading deliveries');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const shipment = shipmentMother.build({
    ...{ id: 'demo:1', trackingNumber: 'Comet', status: 'preparing' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('shipment', () => shipment)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
