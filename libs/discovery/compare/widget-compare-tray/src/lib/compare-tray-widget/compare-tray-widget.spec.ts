import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { CompareStore } from '@marketplace/discovery/compare/data-access';
import {
  CompareSeed,
  provideCompareFakes,
} from '@marketplace/discovery/compare/testing';
import { CompareTrayOptions } from '../compare-tray-options';
import { CompareTraySettings } from '../compare-tray-settings/compare-tray-settings';
import { CompareTrayWidget } from '../compare-tray-widget/compare-tray-widget';

describe(CompareTrayWidget, () => {
  it('counts what there is', async () => {
    mountCompareTray();
    const first = await screen.findByRole('link', { name: /To compare/ });

    await expect.poll(() => first.textContent).toContain('2');
    await expect
      .poll(() => first.getAttribute('href'))
      .toBe('/wheels/discovery/compare/compare');
  });

  it('adds them up where there is room for one number', async () => {
    mountCompareTray({ design: 'icon' });

    expect(
      await screen.findByRole('link', { name: 'To compare: 2' }),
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

  function mountCompareTray({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CompareSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCompareFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    const kept = TestBed.inject(CompareStore);
    ['demo:1', 'demo:2'].forEach((id) => kept.add(id));
    TestBed.createComponent(CompareTrayWidget);
  }

  function mountSettings(options: Partial<CompareTrayOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<CompareTrayOptions>) => void>();
    TestBed.createComponent(CompareTraySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
