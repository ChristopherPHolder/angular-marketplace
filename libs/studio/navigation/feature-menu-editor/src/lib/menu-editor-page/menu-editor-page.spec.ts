import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { MenuEditorPage } from './menu-editor-page';

describe(MenuEditorPage, () => {
  it('changes the words, the page and the icon of one line', async () => {
    openPage('1');

    const words = await screen.findByRole('textbox', { name: 'What it says' });
    await userEvent.clear(words);
    await userEvent.type(words, 'New here{Tab}');
    await userEvent.click(screen.getByRole('button', { name: 'star' }));
    await save();

    await expect.poll(saved).toEqual([
      { label: 'Home', path: '', icon: 'home' },
      { label: 'New here', path: 'discovery/saved', icon: 'star' },
    ]);
  });

  it('says when there is no such line', async () => {
    openPage('7');

    await screen.findByText('There is no such line');
  });

  const save = () =>
    userEvent.click(screen.getByRole('button', { name: 'Save the draft' }));
  const saved = () => TestBed.inject(StudioBackendFake).saved.navigation;

  function openPage(line: string) {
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
    TestBed.createComponent(MenuEditorPage, {
      bindings: [inputBinding('line', () => line)],
    });
  }
});
