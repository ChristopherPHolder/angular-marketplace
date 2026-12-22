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
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
import { DescriptionOptions } from '../description-options';
import { DescriptionSettings } from '../description-settings/description-settings';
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
    mountDescription({ design: 'expandable' });
    const more = await screen.findByRole('button', { name: 'Read on' });

    await userEvent.click(more);

    await expect.poll(() => more.getAttribute('aria-expanded')).toBe('true');
    expect(more.textContent).toContain('Show less');
  });

  it('says how it gets to people in a tab of its own', async () => {
    mountDescription({
      design: 'tabs',
      options: { delivery: 'By bicycle, in the afternoon.' },
    });

    await userEvent.click(await screen.findByRole('tab', { name: 'Delivery' }));

    await expect
      .poll(() => screen.getByRole('tabpanel').textContent)
      .toContain('By bicycle');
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

  it.each(['plain', 'expandable', 'tabs'])(
    'says what matters as “%s”',
    async (design) => {
      mountDescription({ design });

      expect(
        (
          await screen.findAllByText(
            'It comes with everything it had when it was new.',
          )
        ).length,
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
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DescriptionWidget);
    return repository;
  }

  function mountSettings(options: Partial<DescriptionOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<DescriptionOptions>) => void>();
    TestBed.createComponent(DescriptionSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
