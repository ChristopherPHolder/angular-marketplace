import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideTerritoriesFakes } from '@marketplace/quoting/territories/testing';
import { DrawATerritoryPage } from '../draw-a-territory-page/draw-a-territory-page';

describe(DrawATerritoryPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Name: 'Harbour', Owner: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the territory' }),
    );

    expect(await screen.findByText('The territory is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'quoting/territories/draw-a-territory', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the territory' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Name: 'Harbour', Owner: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the territory' }),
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
        provideTerritoriesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DrawATerritoryPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
