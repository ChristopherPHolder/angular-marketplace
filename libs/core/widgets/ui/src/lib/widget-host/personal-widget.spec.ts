import { Component, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PersonalStore } from '@marketplace/core/configuration/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import {
  injectPreferences,
  injectWidget,
} from '@marketplace/core/widgets/util';
import { WidgetHost } from './widget-host';

@Component({
  selector: 'core-personal-test',
  template: `<p>Show {{ count() }} of {{ title }}</p>
    <button type="button" (click)="own.choose({ count: 9 })">More</button>`,
})
class CountingWidget {
  protected readonly title = injectWidget<{ title: string }>().options.title;
  protected readonly own = injectPreferences(({ count }) => Number(count) || 3);
  protected readonly count = () => this.own();
}

describe('WidgetHost for one person', () => {
  it('lays their options over the placement, and lets the widget keep choices', async () => {
    const store = mount();
    await screen.findByText('Show 3 of Market');

    store.use({
      market: {},
      groups: [
        {
          id: 'vip',
          label: 'VIP',
          values: { 'widget:a/b/c': { title: 'VIPs' } },
        },
      ],
      person: {},
    });
    await screen.findByText('Show 3 of VIPs');
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    await screen.findByText('Show 9 of VIPs');
  });

  it('leaves out what is switched off for them', async () => {
    const store = mount();
    await screen.findByText('Show 3 of Market');

    store.use({
      market: {},
      groups: [],
      person: { features: { 'a/b/c': false } },
    });

    await expect.poll(() => screen.queryByText(/Show/)).toBeNull();
  });

  function mount() {
    TestBed.configureTestingModule({
      providers: [provideWidgetRegistryFake(), provideTrackerFake()],
    });
    TestBed.inject(WidgetRegistryFake).setWidgets({ 'a/b/c': CountingWidget });
    TestBed.createComponent(WidgetHost, {
      bindings: [inputBinding('placement', () => PLACEMENT)],
    });
    return TestBed.inject(PersonalStore);
  }
});

const PLACEMENT = { widget: 'a/b/c', options: { title: 'Market' } };
