import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideGuaranteesFakes } from '@marketplace/treasury/guarantees/testing';
import { ReleaseAGuaranteePage } from '../release-a-guarantee-page/release-a-guarantee-page';

describe(ReleaseAGuaranteePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Guarantee number': 'Harbour',
      'Obligation fulfilled': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for release' }),
    );

    expect(
      await screen.findByText('The bank is asked to release it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/guarantees/release-a-guarantee' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for release' }),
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
      'Guarantee number': 'Harbour',
      'Obligation fulfilled': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for release' }),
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
        provideGuaranteesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReleaseAGuaranteePage);
    return api;
  }
});
