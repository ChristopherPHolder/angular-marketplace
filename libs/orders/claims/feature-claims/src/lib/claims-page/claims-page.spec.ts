import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { provideClaimsFakes } from '@marketplace/orders/claims/testing';
import { ClaimsPage } from './claims-page';

describe(ClaimsPage, () => {
  it('puts what waits for somebody first', async () => {
    openPage([
      claim('demo:1', { subject: 'Lost lamp', status: 'waiting-for-seller' }),
      claim('demo:2', { subject: 'Broken chair', status: 'waiting-for-buyer' }),
      claim('demo:3', { subject: 'Wrong size', status: 'decided' }),
    ]);

    await screen.findByRole('link', { name: 'Broken chair' });
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings.map((one) => one.textContent)).toEqual([
      'It is your turn',
      'Somebody else is busy',
      'Done',
    ]);
    const [yours] = screen.getAllByRole('list');
    expect(
      within(yours).getByRole('link', { name: 'Broken chair' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is glad when there are none', async () => {
    openPage([]);

    expect(await screen.findByText('You have no claims. Good')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage([claim('demo:1', { subject: 'Lost lamp' })], 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByRole('link', { name: 'Lost lamp' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const claim = (id: string, changes: Partial<Claim>) =>
    claimMother.build({ id, ...changes });

  function openPage(claims: readonly Claim[], refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideClaimsFakes({ claims }), provideRouter([])],
    });
    const fake = TestBed.inject(ClaimRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ClaimsPage);
    return fake;
  }
});
