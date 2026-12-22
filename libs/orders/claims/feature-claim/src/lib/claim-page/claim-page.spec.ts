import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { UPLOADED, provideUploadsFake } from '@marketplace/core/media/testing';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { provideClaimsFakes } from '@marketplace/orders/claims/testing';
import { ClaimPage } from './claim-page';

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();

describe(ClaimPage, () => {
  it('sends the answer, and waits for the seller again', async () => {
    const fake = openPage({ status: 'waiting-for-buyer' });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Your answer' }),
      'Half of it is fine.',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Send the answer' }),
    );

    await expect
      .poll(() => fake.getClaims())
      .toMatchObject([
        {
          status: 'waiting-for-seller',
          description: 'One leg is missing.\n\nHalf of it is fine.',
        },
      ]);
    await expect
      .poll(() => screen.queryByRole('textbox', { name: 'Your answer' }))
      .toBeNull();
  });

  it('lets us decide only once the seller is too late', async () => {
    openPage({ status: 'waiting-for-seller', answerBy: inDays(2) });

    await screen.findByText(/The seller has to answer/);
    expect(
      screen.queryByRole('button', { name: 'Ask us to decide' }),
    ).toBeNull();
  });

  it('hands it over to us', async () => {
    const fake = openPage({
      status: 'waiting-for-seller',
      answerBy: inDays(-1),
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask us to decide' }),
    );

    await expect
      .poll(() => fake.getClaims())
      .toMatchObject([{ status: 'escalated' }]);
  });

  it('asks before it takes a claim back', async () => {
    const fake = openPage({ status: 'open' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'It is solved' }),
    );
    expect(fake.getClaims()).toMatchObject([{ status: 'open' }]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take it back' }),
    );

    await expect
      .poll(() => fake.getClaims())
      .toMatchObject([{ status: 'withdrawn' }]);
  });

  it('takes more photos while nobody decided', async () => {
    const fake = openPage({ status: 'open', evidence: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add photos' }),
    );
    await userEvent.upload(
      document.querySelector('input[type=file]') as HTMLInputElement,
      new File(['pixels'], 'leg.jpg', { type: 'image/jpeg' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add them to the claim' }),
    );

    await expect
      .poll(() => fake.getClaims())
      .toMatchObject([{ evidence: [UPLOADED] }]);
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Broken chair' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(changes: Partial<Claim>, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideClaimsFakes({
          claims: [
            claimMother.build({
              id: 'demo:4',
              subject: 'Broken chair',
              description: 'One leg is missing.',
              answerBy: inDays(2),
              ...changes,
            }),
          ],
        }),
        provideUploadsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:4' })) },
        },
      ],
    });
    const fake = TestBed.inject(ClaimRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ClaimPage);
    return fake;
  }
});
