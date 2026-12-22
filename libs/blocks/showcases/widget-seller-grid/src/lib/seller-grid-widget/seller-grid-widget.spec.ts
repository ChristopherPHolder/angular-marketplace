import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ShowcasesSeed,
  provideShowcasesFakes,
} from '@marketplace/blocks/showcases/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { SellerGridOptions } from '../seller-grid-options';
import { SellerGridSettings } from '../seller-grid-settings/seller-grid-settings';
import { SellerGridWidget } from '../seller-grid-widget/seller-grid-widget';

describe(SellerGridWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountSellerGrid({ seed: { sellers: [] } });

    const words = await screen.findByText('There are no sellers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSellerGrid({ seed: { sellers: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('There are no sellers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSellerGrid({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSellerGrid();

    expect(
      (await screen.findAllByText(sellerMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountSellerGrid({
    seed = { sellers: sellerMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ShowcasesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(SellerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SellerGridWidget);
    return repository;
  }

  function mountSettings(options: Partial<SellerGridOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SellerGridOptions>) => void>();
    TestBed.createComponent(SellerGridSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
