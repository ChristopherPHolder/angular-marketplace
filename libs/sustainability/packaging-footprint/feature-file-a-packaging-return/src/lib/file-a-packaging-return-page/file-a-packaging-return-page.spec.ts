import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePackagingFootprintFakes } from '@marketplace/sustainability/packaging-footprint/testing';
import { FileAPackagingReturnPage } from '../file-a-packaging-return-page/file-a-packaging-return-page';

describe(FileAPackagingReturnPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Country of sale': 'Harbour',
      'Year reported': 2000,
      'Total tonnes': 5,
      'Figures are checked': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'File it' }),
    );

    expect(await screen.findByText('The return is filed.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'sustainability/packaging-footprint/file-a-packaging-return',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'File it' }),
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
      'Country of sale': 'Harbour',
      'Year reported': 2000,
      'Total tonnes': 5,
      'Figures are checked': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'File it' }),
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
        providePackagingFootprintFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(FileAPackagingReturnPage);
    return api;
  }
});
