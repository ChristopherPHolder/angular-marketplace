import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideOffsetsFakes } from '@marketplace/sustainability/offsets/testing';
import { RetireOffsetsPage } from '../retire-offsets-page/retire-offsets-page';

describe(RetireOffsetsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Certificate serial': 'Harbour',
      'Tonnes retired': 5,
      'Against which year': 2000,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Retire them' }),
    );

    expect(
      await screen.findByText('They are retired and cannot be used again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sustainability/offsets/retire-offsets' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Retire them' }),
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
      'Certificate serial': 'Harbour',
      'Tonnes retired': 5,
      'Against which year': 2000,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Retire them' }),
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
        provideOffsetsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RetireOffsetsPage);
    return api;
  }
});
