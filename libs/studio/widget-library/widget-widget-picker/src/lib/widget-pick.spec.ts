import { EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Actions } from '@marketplace/core/actions/util';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { Modules } from '@marketplace/core/modules/util';
import { WidgetChoice } from '@marketplace/core/widgets/data-access';
import { provideWidgetLibraryFakes } from '@marketplace/studio/widget-library/testing';
import { widgetPick } from './widget-pick';

describe('widgetPick', () => {
  it('gives the widget somebody chose, and closes', async () => {
    const answer = ask();

    await press(/Buy box/);
    await press('Use this widget');

    await expect(answer).resolves.toEqual({ widget: 'purchase/bag/buy-box' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('starts with the one that is there, and can take another', async () => {
    const answer = ask({ widget: 'purchase/bag/buy-box' });

    await press('Another widget');
    await press(/Gallery/);
    await press('Use this widget');

    await expect(answer).resolves.toEqual({
      widget: 'listing/details/gallery',
    });
  });

  it('gives nothing when somebody changes their mind', async () => {
    const answer = ask();
    await screen.findByRole('button', { name: /Buy box/ });

    await press('Close');

    await expect(answer).resolves.toBeUndefined();
  });

  it('leaves out what this market does without', async () => {
    void ask(undefined, ['listing/details']);
    await screen.findByRole('button', { name: /Gallery/ });

    expect(screen.queryByRole('button', { name: /Buy box/ })).toBeNull();
    await press('Close');
  });

  const press = async (name: string | RegExp) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function ask(start?: WidgetPlacement, modules?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideWidgetLibraryFakes(),
        {
          provide: Modules,
          useValue: {
            isOn: (name) => modules?.includes(name) ?? true,
          } satisfies Pick<Modules, 'isOn'>,
        },
        {
          provide: Actions,
          useFactory: (): Actions => {
            const injector = TestBed.inject(EnvironmentInjector);
            return {
              isAvailable: () => true,
              run: async () =>
                runInInjectionContext(injector, () => widgetPick({})),
            };
          },
        },
      ],
    });
    return TestBed.inject(WidgetChoice).ask(start);
  }
});
