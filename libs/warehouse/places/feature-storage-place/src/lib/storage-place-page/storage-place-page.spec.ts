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
import {
  StoragePlaceStatus,
  storagePlaceTitle,
} from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceRepositoryFake,
  storagePlaceMother,
} from '@marketplace/entities/storage-place/testing';
import { providePlacesFakes } from '@marketplace/warehouse/places/testing';
import { StoragePlacePage } from '../storage-place-page/storage-place-page';

describe(StoragePlacePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(storagePlaceTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(storagePlaceTitle(ONE));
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

    expect(
      (await screen.findAllByText(storagePlaceTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'open' });

    await userEvent.click(await screen.findByRole('button', { name: 'Block' }));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    await expect
      .poll(() => fake.getStoragePlaces())
      .toMatchObject([{ status: 'blocked' }]);
  });

  const ONE = storagePlaceMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: StoragePlaceStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        providePlacesFakes({ storagePlaces: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(StoragePlaceRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(StoragePlacePage);
    return fake;
  }
});
