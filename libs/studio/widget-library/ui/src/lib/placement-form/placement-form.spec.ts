import {
  Component,
  inputBinding,
  output,
  outputBinding,
  signal,
  input,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { PlacementForm } from './placement-form';

const GALLERY = 'listing/details/gallery';

describe(PlacementForm, () => {
  it('changes the design and keeps everything else', async () => {
    const placement = mountForm({ widget: GALLERY, label: 'Pictures' });

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Design' }),
      'Full bleed',
    );

    expect(placement()).toEqual({
      widget: GALLERY,
      label: 'Pictures',
      design: 'full-bleed',
    });
  });

  it('leaves out what is the usual', async () => {
    const placement = mountForm({ widget: GALLERY, only: 'phone' });

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Show on' }),
      'Every screen',
    );

    expect(placement()).toEqual({ widget: GALLERY });
  });

  it('shows the form the widget brings, and takes what it says', async () => {
    const placement = mountForm({
      widget: GALLERY,
      options: { ratio: '4 / 3' },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Now 4 / 3' }),
    );

    expect(placement().options).toEqual({ ratio: '1' });
    await screen.findByRole('button', { name: 'Now 1' });
  });

  function mountForm(start: WidgetPlacement) {
    const placement = signal(start);
    TestBed.createComponent(PlacementForm, {
      bindings: [
        inputBinding('placement', placement),
        inputBinding('designs', () => ['thumbnails', 'full-bleed']),
        inputBinding('settings', () => Settings),
        outputBinding<WidgetPlacement>('changed', (changed) =>
          placement.set(changed),
        ),
      ],
    });
    return placement;
  }

  @Component({
    template: `<button (click)="optionsChange.emit({ ratio: '1' })">
      Now {{ options()['ratio'] }}
    </button>`,
  })
  class Settings {
    readonly options = input<Record<string, unknown>>({});
    readonly optionsChange = output<object>();
  }
});
