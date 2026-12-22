import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { GiftCardBalanceOptions } from '../gift-card-balance-options';
import { GiftCardBalanceSettings } from '../gift-card-balance-settings/gift-card-balance-settings';
import { GiftCardBalanceWidget } from '../gift-card-balance-widget/gift-card-balance-widget';

describe(GiftCardBalanceWidget, () => {
  it('answers what somebody typed in', async () => {
    mountGiftCardBalance();

    await userEvent.type(
      await screen.findByRole('textbox'),
      'GC-7K2M-90QX{Enter}',
    );

    expect((await screen.findByRole('status')).textContent).toContain(
      'GC-7K2M-90QX is one of our gift cards',
    );
  });

  it('answers an example somebody picks', async () => {
    mountGiftCardBalance();

    await userEvent.click(
      await screen.findByRole('button', { name: 'GC-7K2M-90QX' }),
    );

    expect(
      ((await screen.findByRole('textbox')) as HTMLInputElement).value,
    ).toBe('GC-7K2M-90QX');
    expect((await screen.findByRole('status')).textContent).toContain(
      'GC-7K2M-90QX is one of our gift cards',
    );
  });

  it('also says when it knows nothing like it', async () => {
    mountGiftCardBalance();

    await userEvent.type(await screen.findByRole('textbox'), 'HELLO{Enter}');

    expect((await screen.findByRole('status')).textContent).toContain(
      'HELLO isn’t one of ours. They start with GC and have ten signs',
    );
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

  function mountGiftCardBalance(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(GiftCardBalanceWidget);
  }

  function mountSettings(options: Partial<GiftCardBalanceOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<GiftCardBalanceOptions>) => void>();
    TestBed.createComponent(GiftCardBalanceSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
