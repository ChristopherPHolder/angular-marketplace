import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { goalTitle } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { provideQuotasFakes } from '@marketplace/quoting/quotas/testing';
import { SalesQuotaPage } from '../sales-quota-page/sales-quota-page';

describe(SalesQuotaPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(goalTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(goalTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect((await screen.findAllByText(goalTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  const ONE = goalMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
  }: {
    readonly id?: string;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideQuotasFakes({ goals: [ONE] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(GoalRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SalesQuotaPage);
    return fake;
  }
});
