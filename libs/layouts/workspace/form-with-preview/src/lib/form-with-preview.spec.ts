import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { FormWithPreviewDesktop } from './form-with-preview-desktop/form-with-preview-desktop';
import { readFormWithPreviewOptions } from './form-with-preview-options';
import { FormWithPreviewPhone } from './form-with-preview-phone/form-with-preview-phone';
import { FormWithPreviewSettings } from './form-with-preview-settings/form-with-preview-settings';
import { FormWithPreviewSkeleton } from './form-with-preview-skeleton/form-with-preview-skeleton';

describe.each([
  ['phone', FormWithPreviewPhone],
  ['desktop', FormWithPreviewDesktop],
])('form-with-preview on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the detail', 'the main', 'the navigation', 'the toolbar']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('form-with-preview options', () => {
  it('shows the preview as wide as a desktop', async () => {
    mountLayout(FormWithPreviewDesktop, { previewAs: 'desktop' });

    const desktop = await screen.findByRole('button', { name: 'Desktop' });
    expect(desktop.getAttribute('aria-pressed')).toBe('true');
    expect(
      screen
        .getByRole('button', { name: 'Phone' })
        .getAttribute('aria-pressed'),
    ).toBe('false');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readFormWithPreviewOptions({
        previewAs: 'nonsense',
        previewSide: 'nonsense',
      }),
    ).toEqual({ previewAs: 'phone', previewSide: 'end' });
  });
});

describe(FormWithPreviewSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FormWithPreviewSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Show the preview as'),
      'desktop',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      previewAs: 'desktop',
    });
  });
});

describe(FormWithPreviewSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FormWithPreviewSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #toolbar><p>the toolbar</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #detail><p>the detail</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { toolbar, navigation, main, detail } : { main },
        }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountLayout(
  layout: Type<unknown>,
  options: Options = {},
  full = true,
) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('layout', () => layout),
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    getSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent)
        .sort(),
  };
}
