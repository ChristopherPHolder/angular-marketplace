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
import { ListAndDetailDesktop } from './list-and-detail-desktop/list-and-detail-desktop';
import { readListAndDetailOptions } from './list-and-detail-options';
import { ListAndDetailPhone } from './list-and-detail-phone/list-and-detail-phone';
import { ListAndDetailSettings } from './list-and-detail-settings/list-and-detail-settings';
import { ListAndDetailSkeleton } from './list-and-detail-skeleton/list-and-detail-skeleton';

describe.each([
  ['phone', ListAndDetailPhone],
  ['desktop', ListAndDetailDesktop],
])('list-and-detail on a %s', (_, layout) => {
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

describe('list-and-detail options', () => {
  it('folds the menu', async () => {
    mountLayout(ListAndDetailDesktop);
    const button = await screen.findByRole('button', { name: 'Menu' });
    expect(screen.getByRole('navigation').textContent).toBe('the navigation');

    await userEvent.click(button);

    await expect.poll(() => screen.queryByRole('navigation')).toBeNull();
  });

  it('opens the detail of what was chosen and goes back to the list', async () => {
    mountLayout(ListAndDetailPhone);

    await userEvent.click(
      await screen.findByRole('button', { name: 'the main' }),
    );
    const back = await screen.findByRole('button', {
      name: 'Back to the list',
    });
    expect(screen.queryByRole('button', { name: 'the main' })).toBeNull();
    await expect.poll(() => document.activeElement).toBe(back);

    await userEvent.click(back);

    expect(
      await screen.findByRole('button', { name: 'the main' }),
    ).toBeTruthy();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readListAndDetailOptions({ listWidth: 'nonsense', showMenu: 'nonsense' }),
    ).toEqual({ listWidth: 'medium', showMenu: true });
  });
});

describe(ListAndDetailSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ListAndDetailSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the menu open on large screens'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      showMenu: false,
    });
  });
});

describe(ListAndDetailSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(ListAndDetailSkeleton, {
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
    <ng-template #main><button type="button">the main</button></ng-template>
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
