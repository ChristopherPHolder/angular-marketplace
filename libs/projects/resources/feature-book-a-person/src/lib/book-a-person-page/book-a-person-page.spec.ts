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
import { provideResourcesFakes } from '@marketplace/projects/resources/testing';
import { BookAPersonPage } from '../book-a-person-page/book-a-person-page';

describe(BookAPersonPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Person: 'Harbour',
      Project: 'Harbour',
      'First week': '2026-04-02',
      'Hours a week': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book them' }),
    );

    expect(await screen.findByText('The booking is made.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/resources/book-a-person', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Book them' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Person: 'Harbour',
      Project: 'Harbour',
      'First week': '2026-04-02',
      'Hours a week': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book them' }),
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
        provideResourcesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BookAPersonPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
