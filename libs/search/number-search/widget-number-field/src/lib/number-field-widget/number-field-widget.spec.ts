import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { NumberFieldOptions } from '../number-field-options';
import { NumberFieldSettings } from '../number-field-settings/number-field-settings';
import { NumberFieldWidget } from '../number-field-widget/number-field-widget';

describe(NumberFieldWidget, () => {
  it('answers what somebody typed in', async () => {
    mountNumberField();

    await userEvent.type(
      await screen.findByRole('textbox'),
      '4006381333931{Enter}',
    );

    expect((await screen.findByRole('status')).textContent).toContain(
      '4006381333931 is a number we can look for.',
    );
  });

  it('answers an example somebody picks', async () => {
    mountNumberField();

    await userEvent.click(
      await screen.findByRole('button', { name: '4006381333931' }),
    );

    expect(
      ((await screen.findByRole('textbox')) as HTMLInputElement).value,
    ).toBe('4006381333931');
    expect((await screen.findByRole('status')).textContent).toContain(
      '4006381333931 is a number we can look for.',
    );
  });

  it('also says when it knows nothing like it', async () => {
    mountNumberField();

    await userEvent.type(await screen.findByRole('textbox'), '12{Enter}');

    expect((await screen.findByRole('status')).textContent).toContain(
      '12 is too short to be one. Look at the label or the bill.',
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

  function mountNumberField(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NumberFieldWidget);
  }

  function mountSettings(options: Partial<NumberFieldOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<NumberFieldOptions>) => void>();
    TestBed.createComponent(NumberFieldSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
