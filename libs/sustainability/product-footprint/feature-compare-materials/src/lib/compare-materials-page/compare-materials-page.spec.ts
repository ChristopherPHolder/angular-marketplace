import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideProductFootprintFakes } from '@marketplace/sustainability/product-footprint/testing';
import { CompareMaterialsPage } from '../compare-materials-page/compare-materials-page';

describe(CompareMaterialsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Current material': 'Harbour',
      'Alternative material': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
    );

    expect(await screen.findByText('Here is what we found.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'sustainability/product-footprint/compare-materials' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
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
      'Current material': 'Harbour',
      'Alternative material': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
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
        provideProductFootprintFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CompareMaterialsPage);
    return api;
  }
});
