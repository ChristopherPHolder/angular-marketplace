import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { BagSeed, provideBagFakes } from '@marketplace/purchase/bag/testing';
import { SavedForLaterOptions } from '../saved-for-later-options';
import { SavedForLaterSettings } from '../saved-for-later-settings/saved-for-later-settings';
import { SavedForLaterWidget } from '../saved-for-later-widget/saved-for-later-widget';

describe(SavedForLaterWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSavedForLater({ options: { count: 2 } });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByText(listingMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountSavedForLater({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Kept for later' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSavedForLater({ seed: { listings: [] } });

    const words = await screen.findByText('You have kept nothing for later');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSavedForLater({
      seed: { listings: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('You have kept nothing for later');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSavedForLater({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['rows', 'carousel'])('says what matters as “%s”', async (design) => {
    mountSavedForLater({ design });

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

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

  function mountSavedForLater({
    seed = { listings: listingMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BagSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBagFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    const kept = TestBed.inject(BagStore);
    ['demo:1', 'demo:2', 'demo:3', 'demo:4'].forEach((id) =>
      kept.moveToLater(id),
    );
    TestBed.createComponent(SavedForLaterWidget);
    return repository;
  }

  function mountSettings(options: Partial<SavedForLaterOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SavedForLaterOptions>) => void>();
    TestBed.createComponent(SavedForLaterSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
