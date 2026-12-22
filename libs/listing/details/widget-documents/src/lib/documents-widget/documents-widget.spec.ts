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
import { DocumentsOptions } from '../documents-options';
import { DocumentsSettings } from '../documents-settings/documents-settings';
import { DocumentsWidget } from '../documents-widget/documents-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    documents: [
      'Bill of sale | Who bought it first, and when | 2',
      'Manual | Everything it can do, in four languages | 148',
      'Warranty card | Covered until March 2028 | 1',
      'Inspection report | 42 points, two small remarks | 6',
    ],
  },
});

describe(DocumentsWidget, () => {
  it('shows the rest when somebody asks for it', async () => {
    mountDocuments({ design: 'compact' });
    const all = await screen.findByRole('button', { name: 'Show all 4' });
    expect(screen.getAllByRole('listitem')).toHaveLength(2);

    await userEvent.click(all);

    await expect.poll(() => screen.getAllByRole('listitem').length).toBe(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountDocuments({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'There are no documents with this one',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDocuments({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There are no documents with this one',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountDocuments({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDocuments({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'timeline', 'table', 'cards'])(
    'says what matters as “%s”',
    async (design) => {
      mountDocuments({ design });

      expect(
        (await screen.findAllByText('Bill of sale')).length,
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

  function mountDocuments({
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
    TestBed.createComponent(DocumentsWidget);
    return repository;
  }

  function mountSettings(options: Partial<DocumentsOptions>) {
    const optionsChange = vi.fn<(options: Partial<DocumentsOptions>) => void>();
    TestBed.createComponent(DocumentsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
