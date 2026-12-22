import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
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

  it('asks what can be chosen about the widget, and keeps the answer', async () => {
    const placement = mountForm({
      widget: GALLERY,
      options: { ratio: '4 / 3' },
    });

    const chosen = await screen.findByRole('radio', { name: '4 / 3' });
    expect(chosen).toHaveProperty('checked', true);
    await userEvent.click(screen.getByRole('radio', { name: '1' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect.poll(() => placement().options).toEqual({ ratio: '1' });
  });

  function mountForm(start: WidgetPlacement) {
    const placement = signal(start);
    TestBed.createComponent(PlacementForm, {
      bindings: [
        inputBinding('placement', placement),
        inputBinding('designs', () => ['thumbnails', 'full-bleed']),
        inputBinding('settings', () => SETTINGS),
        outputBinding<WidgetPlacement>('changed', (changed) =>
          placement.set(changed),
        ),
      ],
    });
    return placement;
  }
});

const SETTINGS = widgetSettings<{ ratio: string }>(
  (options) => ({ ratio: '16 / 9', ...options }),
  [
    {
      name: 'ratio',
      label: 'Shape',
      type: 'choice',
      options: toOptions(['1', '4 / 3', '16 / 9']),
    },
  ],
);
