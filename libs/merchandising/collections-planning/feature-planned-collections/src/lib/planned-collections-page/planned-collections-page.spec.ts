import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { collectionTitle } from '@marketplace/entities/collection/model';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import {
  CollectionsPlanningSeed,
  provideCollectionsPlanningFakes,
} from '@marketplace/merchandising/collections-planning/testing';
import { PlannedCollectionsPage } from '../planned-collections-page/planned-collections-page';

describe(PlannedCollectionsPage, () => {
  it('shows what there is', async () => {
    const collections = collectionMother.list(3, { status: 'draft' });
    await openPage({ collections });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Planned collections',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(collectionTitle(collections[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      collections: [
        collectionMother.build({
          id: 'demo:1',
          name: 'Lantern',
          status: 'draft',
        }),
        collectionMother.build({
          id: 'demo:2',
          name: 'Compass',
          status: 'draft',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { collections: collectionMother.list(2, { status: 'draft' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const collections = collectionMother.list(1, { status: 'draft' });
    await openPage({ collections }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CollectionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(collectionTitle(collections[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      collections: collectionMother.list(2, { status: 'draft' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CollectionRepositoryFake)
          .getCollections()
          .map(({ status }) => status),
      )
      .toEqual(['published', 'published']);
  });

  async function openPage(
    seed: CollectionsPlanningSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCollectionsPlanningFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PlannedCollectionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CollectionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
