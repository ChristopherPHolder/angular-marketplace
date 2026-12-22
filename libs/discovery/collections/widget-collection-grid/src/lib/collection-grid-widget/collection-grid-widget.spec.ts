import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CollectionsSeed,
  provideCollectionsFakes,
} from '@marketplace/discovery/collections/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { CollectionGridOptions } from '../collection-grid-options';
import { CollectionGridSettings } from '../collection-grid-settings/collection-grid-settings';
import { CollectionGridWidget } from '../collection-grid-widget/collection-grid-widget';

describe(CollectionGridWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCollectionGrid({ options: { count: 2 } });

    await screen.findAllByText(collectionMother.list(1)[0].name);
    expect(screen.queryByText(collectionMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountCollectionGrid({ label: 'In a tab' });

    await screen.findAllByText(collectionMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Collections people follow' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCollectionGrid({ seed: { collections: [] } });

    const words = await screen.findByText(
      'Nobody has put anything together yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCollectionGrid({
      seed: { collections: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Nobody has put anything together yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCollectionGrid({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['covers', 'mosaic', 'rows'])(
    'says what matters as “%s”',
    async (design) => {
      mountCollectionGrid({ design });

      expect(
        (await screen.findAllByText(collectionMother.list(1)[0].name)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountCollectionGrid({
    seed = {
      collections: collectionMother.list(4, {
        status: 'published',
        followers: 12,
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CollectionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCollectionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CollectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CollectionGridWidget);
    return repository;
  }

  function mountSettings(options: Partial<CollectionGridOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<CollectionGridOptions>) => void>();
    TestBed.createComponent(CollectionGridSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
