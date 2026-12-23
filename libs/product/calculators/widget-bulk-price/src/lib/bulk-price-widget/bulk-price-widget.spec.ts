import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PageState } from '@marketplace/core/page-state/util';
import { CHOSEN_QUANTITY } from '@marketplace/entities/listing/model';
import {
  mountOnListing,
  wordsOf,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { BulkPriceWidget } from './bulk-price-widget';

const SOAP = {
  says: { 'price-steps': ['10 | 4', '50 | 3'] },
  listing: { price: { amount: 5, currency: 'EUR' }, quantity: 60 },
};

describe(BulkPriceWidget, () => {
  it('shows every price of a soap, and which one somebody pays', async () => {
    mountOnListing(BulkPriceWidget, SOAP);

    expect(await readRows()).toEqual([
      '1–9 €5',
      '10–49 €4 20%',
      'From 50 €3 40%',
    ]);
    expect(readNow()).toBe('1–9 €5');
    expect(readTotal()).toBe('€5');
  });

  it('counts with what somebody chose elsewhere, and offers the next price', async () => {
    mountOnListing(BulkPriceWidget, SOAP);
    await readRows();
    TestBed.inject(PageState).set(CHOSEN_QUANTITY, 6);

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'With 4 more, each costs €4',
      }),
    );

    await expect.poll(readTotal).toBe('€40');
    expect(readNow()).toBe('10–49 €4 20%');
    expect(TestBed.inject(PageState).get(CHOSEN_QUANTITY)).toBe(10);
  });

  it('says so when more cost less', async () => {
    mountOnListing(BulkPriceWidget, SOAP);
    await readRows();

    TestBed.inject(PageState).set(CHOSEN_QUANTITY, 48);

    expect(
      await screen.findByRole('button', {
        name: 'Take 2 more and pay €42 less',
      }),
    ).toBeTruthy();
  });

  it('offers a group only the places there are', async () => {
    mountOnListing(BulkPriceWidget, {
      says: { 'price-steps': ['20 | 30'] },
      listing: { price: { amount: 40, currency: 'EUR' }, quantity: 12 },
      options: { one: 'People' },
    });

    expect(await readRows()).toEqual(['1–19 €40', 'From 20 €30 25%']);
    expect(screen.queryByRole('button', { name: /more, each/ })).toBeNull();
  });

  it('gives its place back when there is one price for everybody', async () => {
    const { host } = mountOnListing(BulkPriceWidget);

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readRows = async () => {
    const table = await screen.findByRole('table');
    return wordsOfAll(within(table).getAllByRole('row')).slice(1);
  };
  const readNow = () =>
    wordsOfAll(screen.getAllByRole('row', { current: true })).join();
  const readTotal = () => wordsOf(screen.getByRole('status'));
});
