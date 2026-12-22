import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { BeforeAndAfter } from './before-and-after';

describe(BeforeAndAfter, () => {
  it('goes to another page on both sides', async () => {
    TestBed.configureTestingModule({ providers: [provideMarketsFakes()] });
    TestBed.createComponent(BeforeAndAfter, {
      bindings: [
        inputBinding('market', () => 'sneakers'),
        inputBinding('pages', () => [
          { label: 'Start', path: '' },
          { label: 'Search', path: 'search' },
        ]),
        inputBinding('beforeLabel', () => 'Version 1'),
      ],
    });
    TestBed.tick();

    await userEvent.click(screen.getByRole('radio', { name: 'Search' }));

    await expect
      .poll(() =>
        screen
          .getAllByTitle<HTMLIFrameElement>('Preview of the market')
          .map(({ src }) => new URL(src).pathname),
      )
      .toEqual(['/sneakers/search', '/sneakers/search']);
    expect(screen.getByText('Version 1')).toBeTruthy();
  });
});
