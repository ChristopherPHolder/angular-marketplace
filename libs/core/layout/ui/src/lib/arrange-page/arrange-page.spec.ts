import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PersonalStore } from '@marketplace/core/configuration/util';
import { planPage } from '@marketplace/core/layout/util';
import { provideLanguagesFake } from '@marketplace/core/localization/testing';
import { ArrangePage } from './arrange-page';

const PLAN = planPage({
  template: 'dashboard',
  slots: {
    main: [
      {
        arrange: 'stack',
        widgets: [
          { widget: 'selling/overview/sales-today' },
          { widget: 'selling/overview/to-do-list' },
        ],
      },
    ],
  },
});

describe(ArrangePage, () => {
  it('hides a widget, keeps the arrangement by name, and resets', async () => {
    const { store } = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Arrange this page' }),
    );

    await userEvent.click(screen.getByRole('checkbox', { name: 'To do list' }));
    await userEvent.type(screen.getByRole('textbox'), 'Short');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Back to the usual' }),
    );

    const own = store.layers().person['layout:home'];
    expect(own).toEqual({
      saved: [expect.objectContaining({ name: 'Short' })],
    });
    await userEvent.click(screen.getByRole('button', { name: 'Short' }));
    expect(store.layers().person['layout:home']?.['hidden']).toEqual([
      'selling/overview/to-do-list',
    ]);
  });

  function openPage() {
    TestBed.configureTestingModule({ providers: [provideLanguagesFake({})] });
    TestBed.createComponent(ArrangePage, {
      bindings: [
        inputBinding('page', () => 'home'),
        inputBinding('plan', () => PLAN),
      ],
    });
    return { store: TestBed.inject(PersonalStore) };
  }
});
