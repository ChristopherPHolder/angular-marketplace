import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Cover, coverTitle } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import {
  ClaimsHandlingSeed,
  provideClaimsHandlingFakes,
} from '@marketplace/insurance/claims-handling/testing';
import { ClaimPipelinePage } from '../claim-pipeline-page/claim-pipeline-page';

describe(ClaimPipelinePage, () => {
  it('shows the newest', async () => {
    openPage({ covers: [coverMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          coverTitle(coverMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ covers: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(coverTitle(coverMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Cover claims/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/insurance/claims-handling');
  });

  function openPage(seed: ClaimsHandlingSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideClaimsHandlingFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CoverRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ClaimPipelinePage);
    return fake;
  }
});
