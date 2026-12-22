import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  VouchersSeed,
  provideVouchersFakes,
} from '@marketplace/purchase/vouchers/testing';
import { VoucherFieldOptions } from '../voucher-field-options';
import { VoucherFieldSettings } from '../voucher-field-settings/voucher-field-settings';
import { VoucherFieldWidget } from '../voucher-field-widget/voucher-field-widget';

describe(VoucherFieldWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountVoucherField();
    await screen.findByLabelText(/^Your code/);

    await fillInForm({ 'Your code': 'Something of our own' });
    await userEvent.click(screen.getByRole('button', { name: 'Use it' }));

    expect(
      await screen.findByText('It works. The checkout shows what you save'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends nothing before it has what it needs', async () => {
    mountVoucherField();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Use it' }),
    );

    expect(
      await screen.findByLabelText(/^Your code/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.queryByText('It works. The checkout shows what you save'),
    ).toBeNull();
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

  function mountVoucherField({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: VouchersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVouchersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(VoucherFieldWidget);
  }

  function mountSettings(options: Partial<VoucherFieldOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<VoucherFieldOptions>) => void>();
    TestBed.createComponent(VoucherFieldSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
