import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { VirtualList } from './virtual-list';

describe(VirtualList, () => {
  it('draws only the rows near what can be seen', async () => {
    mountVirtualList();

    await expect.poll(getRows).toHaveLength(14);
    expect(getRows()[0]).toBe('Offer 0');
  });

  it('draws the rows someone scrolls to', async () => {
    mountVirtualList();

    await scrollTo(4000);

    await expect.poll(getRows).toContain('Offer 100');
    expect(getRows()).not.toContain('Offer 0');
  });

  it('says where a row is in the whole list', async () => {
    mountVirtualList();
    await scrollTo(4000);

    const row = await screen.findByText('Offer 100');

    expect(row.getAttribute('aria-posinset')).toBe('101');
    expect(row.getAttribute('aria-setsize')).toBe('1000');
  });

  it('asks for more once at the end, and again after it got more', async () => {
    const { offers, asked } = mountVirtualList();
    await expect.poll(getRows).not.toEqual([]);
    expect(asked()).toBe(0);

    await scrollTo(39_600);
    await expect.poll(asked).toBe(1);
    await scrollTo(39_590);
    offers.update((list) => [...list, 'One more']);

    await expect.poll(asked).toBe(2);
  });
});

@Component({
  imports: [VirtualList],
  template: `
    <ds-virtual-list
      label="Offers"
      itemHeight="40"
      [items]="offers()"
      (endReached)="asked.set(asked() + 1)"
    >
      <ng-template let-offer>{{ offer }}</ng-template>
    </ds-virtual-list>
  `,
})
class VirtualListHost {
  readonly asked = signal(0);
  readonly offers = signal(
    Array.from({ length: 1000 }, (_, index) => `Offer ${index}`),
  );
}

function mountVirtualList() {
  return TestBed.createComponent(VirtualListHost).componentInstance;
}

async function scrollTo(top: number) {
  const list = await screen.findByRole('list', { name: 'Offers' });
  fireEvent.scroll(list, { target: { scrollTop: top } });
}

function getRows() {
  return screen
    .queryAllByRole('listitem')
    .map((row) => row.textContent?.trim());
}
