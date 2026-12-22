import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { MenusPage } from './menus-page';

describe(MenusPage, () => {
  it('takes a line out', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take out: Saved' }),
    );
    await save();

    await expect
      .poll(saved)
      .toEqual([{ label: 'Home', path: '', icon: 'home' }]);
  });

  it('adds a page that was looked for', async () => {
    openPage();

    await userEvent.type(await screen.findByRole('combobox'), 'land');
    await userEvent.click(
      await screen.findByRole('option', { name: 'Landing' }),
    );
    await save();

    await expect.poll(saved).toHaveLength(3);
  });

  it('moves a line with the keyboard', async () => {
    openPage();

    const handle = await screen.findByRole('button', { name: 'Move: Saved' });
    handle.focus();
    await userEvent.keyboard(' {ArrowUp} ');
    await save();

    await expect
      .poll(() => saved()?.map(({ label }) => label))
      .toEqual(['Saved', 'Home']);
  });

  const save = () =>
    userEvent.click(screen.getByRole('button', { name: 'Save the draft' }));
  const saved = () => TestBed.inject(StudioBackendFake).saved.navigation;

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({
          configuration: {
            navigation: [
              { label: 'Home', path: '', icon: 'home' },
              { label: 'Saved', path: 'discovery/saved', icon: 'heart' },
            ],
          },
        }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(MenusPage);
  }
});
