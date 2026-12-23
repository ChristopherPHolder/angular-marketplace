import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideProductsFakes } from '@marketplace/insurance/products/testing';
import { SetExclusionsPage } from '../set-exclusions-page/set-exclusions-page';

describe(SetExclusionsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Product name': 'Harbour',
      'Not covered': 'Close to the water, if possible',
      'Applies from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the exclusions' }),
    );

    expect(
      await screen.findByText('New covers carry these exclusions.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'insurance/products/set-exclusions' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the exclusions' }),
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
      'Product name': 'Harbour',
      'Not covered': 'Close to the water, if possible',
      'Applies from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the exclusions' }),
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
        provideProductsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SetExclusionsPage);
    return api;
  }
});
