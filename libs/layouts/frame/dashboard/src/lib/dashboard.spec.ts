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
import { DashboardDesktop } from './dashboard-desktop/dashboard-desktop';
import { readDashboardOptions } from './dashboard-options';
import { DashboardPhone } from './dashboard-phone/dashboard-phone';
import { DashboardSettings } from './dashboard-settings/dashboard-settings';
import { DashboardSkeleton } from './dashboard-skeleton/dashboard-skeleton';

describe.each([
  ['phone', DashboardPhone],
  ['desktop', DashboardDesktop],
])('dashboard on a %s', (_, layout) => {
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

describe('dashboard options', () => {
  it('closes the panel', async () => {
    mountLayout(DashboardDesktop);
    const button = await screen.findByRole('button', {
      name: 'Close the panel',
    });
    expect(screen.getByRole('complementary').textContent).toBe('the aside');

    await userEvent.click(button);

    await expect.poll(() => screen.queryByRole('complementary')).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readDashboardOptions({ density: 'nonsense', asideOpen: 'nonsense' }),
    ).toEqual({ density: 'comfortable', asideOpen: true });
  });
});

describe(DashboardSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(DashboardSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the panel open'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      asideOpen: false,
    });
  });
});

describe(DashboardSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(DashboardSkeleton, {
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
