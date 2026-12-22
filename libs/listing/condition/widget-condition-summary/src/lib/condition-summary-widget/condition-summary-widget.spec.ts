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
import { ConditionSummaryOptions } from '../condition-summary-options';
import { ConditionSummarySettings } from '../condition-summary-settings/condition-summary-settings';
import { ConditionSummaryWidget } from '../condition-summary-widget/condition-summary-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: { condition: 'Good' },
});

describe(ConditionSummaryWidget, () => {
  it('marks where this one stands', async () => {
    mountConditionSummary();
    const here = await screen.findByText('Good', { selector: 'li' });

    expect(here.getAttribute('aria-current')).toBe('true');
  });

  it('disappears when there is nothing to show', async () => {
    mountConditionSummary({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText(
      'The seller hasn’t said anything about this yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountConditionSummary({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The seller hasn’t said anything about this yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountConditionSummary({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountConditionSummary({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'steps', 'dial', 'badge'])(
    'says what matters as “%s”',
    async (design) => {
      mountConditionSummary({ design });

      expect((await screen.findAllByText(/Good/)).length).toBeGreaterThan(0);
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

  function mountConditionSummary({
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
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ConditionSummaryWidget);
    return repository;
  }

  function mountSettings(options: Partial<ConditionSummaryOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ConditionSummaryOptions>) => void>();
    TestBed.createComponent(ConditionSummarySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
