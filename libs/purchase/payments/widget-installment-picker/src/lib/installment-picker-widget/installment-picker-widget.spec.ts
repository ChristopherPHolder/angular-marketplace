import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  PaymentsSeed,
  providePaymentsFakes,
} from '@marketplace/purchase/payments/testing';
import { InstallmentPickerOptions } from '../installment-picker-options';
import { InstallmentPickerSettings } from '../installment-picker-settings/installment-picker-settings';
import { InstallmentPickerWidget } from '../installment-picker-widget/installment-picker-widget';

const listing = listingMother.build({
  id: 'demo:1',
  price: { amount: 900, currency: 'EUR' },
});

describe(InstallmentPickerWidget, () => {
  it('goes on with the one somebody takes', async () => {
    mountInstallmentPicker();

    const links = await screen.findAllByRole('link', { name: 'Pay like this' });
    expect(links).toHaveLength(3);
    await expect
      .poll(() =>
        new URL(
          links[1].getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('plan'),
      )
      .toBe('6 months');
  });

  it('ticks off what is in which one', async () => {
    mountInstallmentPicker({ design: 'table' });

    const row = await screen.findByRole('row', {
      name: /^The first part in 30 days/,
    });
    expect(
      [...row.querySelectorAll('ds-icon')].map(
        (icon) =>
          icon.getAttribute('aria-label') ??
          icon.querySelector('[aria-label]')?.getAttribute('aria-label'),
      ),
    ).toEqual(['No', 'Yes', 'Yes']);
  });

  it('needs a page that is about one', async () => {
    mountInstallmentPicker({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountInstallmentPicker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['columns', 'table'])('says what matters as “%s”', async (design) => {
    mountInstallmentPicker({ design });

    expect((await screen.findAllByText('3 months')).length).toBeGreaterThan(0);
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

  function mountInstallmentPicker({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PaymentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePaymentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(InstallmentPickerWidget);
    return repository;
  }

  function mountSettings(options: Partial<InstallmentPickerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<InstallmentPickerOptions>) => void>();
    TestBed.createComponent(InstallmentPickerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
