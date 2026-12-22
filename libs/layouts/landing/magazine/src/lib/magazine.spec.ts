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
import { MagazineDesktop } from './magazine-desktop/magazine-desktop';
import { readMagazineOptions } from './magazine-options';
import { MagazinePhone } from './magazine-phone/magazine-phone';
import { MagazineSettings } from './magazine-settings/magazine-settings';
import { MagazineSkeleton } from './magazine-skeleton/magazine-skeleton';

describe.each([
  ['phone', MagazinePhone],
  ['desktop', MagazineDesktop],
])('magazine on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the extra', 'the footer', 'the hero', 'the main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('magazine options', () => {
  it('calls the smaller stories what the market calls them', async () => {
    mountLayout(MagazinePhone, { extraTitle: 'Fresh from the studio' });

    expect(
      await screen.findByRole('heading', { name: 'Fresh from the studio' }),
    ).toBeTruthy();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(readMagazineOptions({ extraTitle: 7, lead: 'nonsense' })).toEqual({
      extraTitle: 'More stories',
      lead: 'start',
    });
  });
});

describe(MagazineSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(MagazineSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the cover story'),
      'end',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      lead: 'end',
    });
  });
});

describe(MagazineSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(MagazineSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { hero, main, extra, footer } : { main },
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
