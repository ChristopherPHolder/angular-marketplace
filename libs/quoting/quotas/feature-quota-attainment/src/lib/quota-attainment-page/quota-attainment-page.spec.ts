import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { userTitle } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  QuotasSeed,
  provideQuotasFakes,
} from '@marketplace/quoting/quotas/testing';
import { QuotaAttainmentPage } from '../quota-attainment-page/quota-attainment-page';

describe(QuotaAttainmentPage, () => {
  it('shows the newest', async () => {
    openPage({ users: [userMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          userTitle(userMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ users: [] });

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
      (await screen.findAllByText(userTitle(userMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Sales quotas/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/quoting/quotas');
  });

  function openPage(seed: QuotasSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideQuotasFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(UserRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(QuotaAttainmentPage);
    return fake;
  }
});
