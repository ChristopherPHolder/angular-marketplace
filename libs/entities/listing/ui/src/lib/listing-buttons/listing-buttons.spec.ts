import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ListingButtons } from './listing-buttons';

describe(ListingButtons, () => {
  it('compares the listing it stands on', async () => {
    const actions = mountButtons();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare: Comet' }),
    );

    expect(actions.ran()).toEqual([
      { name: 'compare.toggle', params: { listingId: 'demo:7' } },
    ]);
  });

  it('leaves out what the market switched off', async () => {
    mountButtons({ without: 'compare.toggle' });

    await screen.findByRole('button', { name: 'Save it for later: Comet' });

    expect(screen.getAllByRole('button')).toHaveLength(1);
  });

  function mountButtons({ without = '' } = {}) {
    TestBed.configureTestingModule({ providers: [provideActionsFake()] });
    const actions = TestBed.inject(ActionsFake);
    actions.setUnavailable(without);
    const listing = listingMother.build({ id: 'demo:7', title: 'Comet' });
    TestBed.createComponent(ListingButtons, {
      bindings: [inputBinding('listing', () => listing)],
    });
    return actions;
  }
});
