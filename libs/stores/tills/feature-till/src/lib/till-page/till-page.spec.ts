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
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TillStatus, tillTitle } from '@marketplace/entities/till/model';
import {
  TillRepositoryFake,
  tillMother,
} from '@marketplace/entities/till/testing';
import { provideTillsFakes } from '@marketplace/stores/tills/testing';
import { TillPage } from '../till-page/till-page';

describe(TillPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(tillTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(tillTitle(ONE));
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

    expect((await screen.findAllByText(tillTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'closed' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again' }),
    );

    await expect
      .poll(() => fake.getTills())
      .toMatchObject([{ status: 'open' }]);
  });

  const ONE = tillMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: TillStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideTillsFakes({ tills: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(TillRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TillPage);
    return fake;
  }
});
