import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import {
  RequestsForInformationSeed,
  provideRequestsForInformationFakes,
} from '@marketplace/sourcing/requests-for-information/testing';
import { ClosingDateWidget } from '../closing-date-widget/closing-date-widget';

describe(ClosingDateWidget, () => {
  it('counts down to the next one', async () => {
    mountClosingDate();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountClosingDate({ seed: { forms: [] }, options: { whenEmpty: 'say' } });

    expect(
      await screen.findByText('No questionnaire closes soon'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountClosingDate({ seed: { forms: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No questionnaire closes soon');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountClosingDate({ seed: { forms: [] } });

    const words = await screen.findByText('No questionnaire closes soon');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountClosingDate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountClosingDate({
    seed = {
      forms: [
        formMother.build({
          id: 'demo:1',
          status: 'open',
          closesAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RequestsForInformationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRequestsForInformationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(FormRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ClosingDateWidget);
    return repository;
  }
});
