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
  ConditionSeed,
  provideConditionFakes,
} from '@marketplace/listing/condition/testing';
import { InspectionBadgeOptions } from '../inspection-badge-options';
import { InspectionBadgeSettings } from '../inspection-badge-settings/inspection-badge-settings';
import { InspectionBadgeWidget } from '../inspection-badge-widget/inspection-badge-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    checks: [
      'Inspected on 42 points | Two small remarks, nothing that needs repair | Orrin Test House | 2026-02-11',
      'Serial number checked | Not reported as stolen | Orrin Test House | 2026-02-11',
      'Safe to use | Passed the electrical test | Harlow & Pike | 2026-01-20',
    ],
  },
});

describe(InspectionBadgeWidget, () => {
  it('names everything that was checked', async () => {
    mountInspectionBadge();

    expect(await screen.findAllByRole('listitem')).toHaveLength(3);
  });

  it('explains what a promise means', async () => {
    mountInspectionBadge();

    expect(
      await screen.findByText('Two small remarks, nothing that needs repair'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountInspectionBadge({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('Nobody has inspected this one yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountInspectionBadge({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nobody has inspected this one yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountInspectionBadge({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountInspectionBadge({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountInspectionBadge();

    expect(
      (await screen.findAllByText('Inspected on 42 points')).length,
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

  function mountInspectionBadge({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ConditionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideConditionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(InspectionBadgeWidget);
    return repository;
  }

  function mountSettings(options: Partial<InspectionBadgeOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<InspectionBadgeOptions>) => void>();
    TestBed.createComponent(InspectionBadgeSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
