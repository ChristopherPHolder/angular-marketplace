import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAttributeMappingFakes } from '@marketplace/catalog-ops/attribute-mapping/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { MapAnAttributePage } from '../map-an-attribute-page/map-an-attribute-page';

describe(MapAnAttributePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Source name': 'Harbour',
      'Our attribute': 'Harbour',
      'Source value': 'Harbour',
      'Our value': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save mapping' }),
    );

    expect(
      await screen.findByText('Saved. Matching values convert now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'catalog-ops/attribute-mapping/map-an-attribute' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save mapping' }),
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
      'Source name': 'Harbour',
      'Our attribute': 'Harbour',
      'Source value': 'Harbour',
      'Our value': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save mapping' }),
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
        provideAttributeMappingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MapAnAttributePage);
    return api;
  }
});
