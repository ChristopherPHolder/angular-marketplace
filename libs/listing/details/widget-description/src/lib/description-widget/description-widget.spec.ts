import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
import { DescriptionWidget } from '../description-widget/description-widget';

const listing = listingMother.build({
  id: 'demo:1',
  description: [
    'Bought in spring and looked after ever since.',
    'It comes with everything it had when it was new.',
  ].join('\n\n'),
});

describe(DescriptionWidget, () => {
  it('shows the rest when somebody wants to read on', async () => {
    mountDescription();
    const more = await screen.findByRole('button', { name: 'Read on' });

    await userEvent.click(more);

    await expect.poll(() => more.getAttribute('aria-expanded')).toBe('true');
    expect(more.textContent).toContain('Show less');
  });

  it('disappears when there is nothing to show', async () => {
    mountDescription({
      seed: { listings: [{ ...listing, description: undefined }] },
    });

    const words = await screen.findByText(
      'The seller hasn’t written anything about it',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDescription({
      seed: { listings: [{ ...listing, description: undefined }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The seller hasn’t written anything about it',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountDescription({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDescription({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDescription();

    expect(
      (
        await screen.findAllByText(
          'It comes with everything it had when it was new.',
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountDescription({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DetailsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DescriptionWidget);
    return repository;
  }
});
