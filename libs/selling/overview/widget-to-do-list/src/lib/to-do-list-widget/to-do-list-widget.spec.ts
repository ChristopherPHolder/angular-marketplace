import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideOverviewFakes } from '@marketplace/selling/overview/testing';
import { ToDoListWidget } from './to-do-list-widget';

describe(ToDoListWidget, () => {
  it('counts what waits', async () => {
    mountList();

    expect(
      await screen.findByRole('link', { name: 'Sales to pack 1' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('link', { name: 'Drafts to finish 1' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can leave out what has time', async () => {
    mountList({ onlyUrgent: true });

    await screen.findByRole('link', { name: 'Sales to pack 1' });
    expect(screen.queryByRole('link', { name: /Drafts/ })).toBeNull();
  });

  function mountList(options = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideOverviewFakes({
          orders: [orderMother.build({ id: 'demo:1', status: 'paid' })],
          listings: [listingMother.build({ id: 'demo:2', status: 'draft' })],
        }),
        provideWidget({ options, context: {} }),
      ],
    });
    TestBed.createComponent(ToDoListWidget);
  }
});
