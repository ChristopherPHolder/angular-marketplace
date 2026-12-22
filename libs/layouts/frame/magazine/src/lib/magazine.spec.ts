import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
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
      .toEqual([
        'the aside',
        'the footer',
        'the header',
        'the main',
        'the navigation',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('magazine options', () => {
  it('names the side column after what the market calls it', async () => {
    mountLayout(MagazineDesktop, { asideTitle: 'Spring edition' });

    const aside = await screen.findByRole('complementary');
    expect(within(aside).getByRole('heading').textContent).toBe(
      'Spring edition',
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readMagazineOptions({
        masthead: 'nonsense',
        rules: 'nonsense',
        asideTitle: 7,
      }),
    ).toEqual({
      masthead: 'centered',
      rules: 'thick',
      asideTitle: 'In this issue',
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
      await screen.findByLabelText('Name of the magazine'),
      'start',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      masthead: 'start',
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
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full()
            ? { header, navigation, main, aside, footer }
            : { main },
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
