import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ButtonRowOptions } from '../button-row-options';
import { ButtonRowSettings } from '../button-row-settings/button-row-settings';
import { ButtonRowWidget } from '../button-row-widget/button-row-widget';

describe(ButtonRowWidget, () => {
  it('leads into the market', async () => {
    mountButtonRow({
      options: {
        buttons: [{ label: 'Sell something', link: 'selling/overview' }],
      },
    });

    const link = await screen.findByRole('link', { name: 'Sell something' });
    await expect
      .poll(() => link)
      .toHaveProperty(
        'pathname',
        expect.stringMatching(/\/selling\/overview$/),
      );
  });

  it('says what matters', async () => {
    mountButtonRow();

    expect((await screen.findAllByText('Look around')).length).toBeGreaterThan(
      0,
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

  function mountButtonRow(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ButtonRowWidget);
  }

  function mountSettings(options: Partial<ButtonRowOptions>) {
    const optionsChange = vi.fn<(options: Partial<ButtonRowOptions>) => void>();
    TestBed.createComponent(ButtonRowSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
