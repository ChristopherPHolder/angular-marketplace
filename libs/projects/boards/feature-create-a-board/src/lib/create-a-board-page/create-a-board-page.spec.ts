import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBoardsFakes } from '@marketplace/projects/boards/testing';
import { CreateABoardPage } from '../create-a-board-page/create-a-board-page';

describe(CreateABoardPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Board name': 'Harbour', Team: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the board' }),
    );

    expect(await screen.findByText('The board is ready.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/boards/create-a-board' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the board' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Board name': 'Harbour', Team: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the board' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideBoardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CreateABoardPage);
    return api;
  }
});
