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
import { DashboardGridDesktop } from './dashboard-grid-desktop/dashboard-grid-desktop';
import { readDashboardGridOptions } from './dashboard-grid-options';
import { DashboardGridPhone } from './dashboard-grid-phone/dashboard-grid-phone';
import { DashboardGridSettings } from './dashboard-grid-settings/dashboard-grid-settings';
import { DashboardGridSkeleton } from './dashboard-grid-skeleton/dashboard-grid-skeleton';

describe.each([
  ['phone', DashboardGridPhone],
  ['desktop', DashboardGridDesktop],
])('dashboard-grid on a %s', (_, layout) => {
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

describe('dashboard-grid options', () => {
  it('puts the details below the figures', async () => {
    mountLayout(DashboardGridDesktop, { detail: 'below' });

    expect(
      (await screen.findByRole('region', { name: 'Details' })).textContent,
    ).toBe('the detail');
    expect(screen.queryByRole('complementary')).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readDashboardGridOptions({ detail: 'nonsense', detailFirst: 'nonsense' }),
    ).toEqual({ detail: 'beside', detailFirst: false });
  });
});

describe(DashboardGridSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(DashboardGridSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText(
        'Put the details above the figures on phones',
      ),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      detailFirst: true,
    });
  });
});

describe(DashboardGridSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(DashboardGridSkeleton, {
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
