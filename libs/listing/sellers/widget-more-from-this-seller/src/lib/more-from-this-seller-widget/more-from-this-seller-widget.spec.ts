import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SellersSeed,
  provideSellersFakes,
} from '@marketplace/listing/sellers/testing';
import { MoreFromThisSellerOptions } from '../more-from-this-seller-options';
import { MoreFromThisSellerSettings } from '../more-from-this-seller-settings/more-from-this-seller-settings';
import { MoreFromThisSellerWidget } from '../more-from-this-seller-widget/more-from-this-seller-widget';

describe(MoreFromThisSellerWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMoreFromThisSeller({ options: { count: 2 } });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByText(listingMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountMoreFromThisSeller({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'More from this seller' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMoreFromThisSeller({
      seed: { listings: listingMother.list(4).slice(3) },
    });

    const words = await screen.findByText(
      'This seller has nothing else at the moment',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMoreFromThisSeller({
      seed: { listings: listingMother.list(4).slice(3) },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'This seller has nothing else at the moment',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountMoreFromThisSeller({ context: {} });

    expect(
      await screen.findByText('Open a listing to see who sells it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMoreFromThisSeller({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'rows', 'carousel', 'table'])(
    'says what matters as “%s”',
    async (design) => {
      mountMoreFromThisSeller({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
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

  function mountMoreFromThisSeller({
    seed = { listings: listingMother.list(4, { sellerId: 'demo:1' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SellersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:4' }, ...placed }),
        provideSellersFakes(seed),
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MoreFromThisSellerWidget);
    return repository;
  }

  function mountSettings(options: Partial<MoreFromThisSellerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<MoreFromThisSellerOptions>) => void>();
    TestBed.createComponent(MoreFromThisSellerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
