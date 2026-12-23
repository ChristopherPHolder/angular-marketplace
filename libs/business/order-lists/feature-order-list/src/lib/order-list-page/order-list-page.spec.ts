import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideOrderListsFakes } from '@marketplace/business/order-lists/testing';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import {
  CollectionStatus,
  collectionTitle,
} from '@marketplace/entities/collection/model';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { OrderListPage } from '../order-list-page/order-list-page';

describe(OrderListPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(collectionTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(collectionTitle(ONE));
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
      (await screen.findAllByText(collectionTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish' }),
    );

    await expect
      .poll(() => fake.getCollections())
      .toMatchObject([{ status: 'published' }]);
  });

  it('offers only what this market can do', async () => {
    openPage({ unavailable: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add to bag' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'bag.add', params: { collectionId: ONE.id } },
    ]);
  });

  const ONE = collectionMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
    unavailable = [],
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: CollectionStatus;
    readonly unavailable?: readonly string[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideOrderListsFakes({ collections: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    TestBed.inject(ActionsFake).setUnavailable(...unavailable);
    const fake = TestBed.inject(CollectionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(OrderListPage);
    return fake;
  }
});
