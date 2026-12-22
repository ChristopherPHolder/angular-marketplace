import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { BagSeed, provideBagFakes } from '@marketplace/purchase/bag/testing';
import { BagButtonOptions } from '../bag-button-options';
import { BagButtonSettings } from '../bag-button-settings/bag-button-settings';
import { BagButtonWidget } from '../bag-button-widget/bag-button-widget';

describe(BagButtonWidget, () => {
  it('counts what there is', async () => {
    mountBagButton();
    const first = await screen.findByRole('link', { name: /Bag/ });

    await expect.poll(() => first.textContent).toContain('3');
    await expect
      .poll(() => first.getAttribute('href'))
      .toBe('/wheels/purchase/bag');
  });

  it('says how many wait to who can’t see the dot', async () => {
    mountBagButton();

    expect(
      await screen.findByRole('link', { name: /3 waiting/ }),
    ).toBeInstanceOf(HTMLElement);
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

  function mountBagButton({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BagSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBagFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    const bag = TestBed.inject(BagStore);
    bag.add('demo:1', 2);
    bag.add('demo:2');
    TestBed.createComponent(BagButtonWidget);
  }

  function mountSettings(options: Partial<BagButtonOptions>) {
    const optionsChange = vi.fn<(options: Partial<BagButtonOptions>) => void>();
    TestBed.createComponent(BagButtonSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
