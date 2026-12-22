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
import { providePhotoSearchFakes } from '@marketplace/search/photo-search/testing';
import { SearchByPhotoPage } from '../search-by-photo-page/search-by-photo-page';

describe(SearchByPhotoPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Link to the photo': 'https://harbour.example/file' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Find something like this' }),
    );

    expect(
      await screen.findByText('These look most like your photo.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'search/photo-search/search-by-photo', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Find something like this' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Link to the photo': 'https://harbour.example/file' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Find something like this' }),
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
        providePhotoSearchFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SearchByPhotoPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
