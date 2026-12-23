import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ConfiguratorSeed,
  provideConfiguratorFakes,
} from '@marketplace/product/configurator/testing';
import { PartBuilderWidget } from '../part-builder-widget/part-builder-widget';

describe(PartBuilderWidget, () => {
  it('adds up what somebody chooses', async () => {
    mountPartBuilder();

    await userEvent.click(await screen.findByRole('radio', { name: /^Large/ }));

    expect((await screen.findAllByText(/280/)).length).toBeGreaterThan(0);
  });

  it('sends what was chosen', async () => {
    mountPartBuilder();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for this one' }),
    );

    expect(
      await screen.findByText(
        'The seller has your choice, and answers with a date.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      { body: { answers: { total: 220 } } },
    ]);
  });

  it('says what matters', async () => {
    mountPartBuilder();

    expect((await screen.findAllByText(/220/)).length).toBeGreaterThan(0);
  });

  function mountPartBuilder({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ConfiguratorSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideConfiguratorFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PartBuilderWidget);
  }
});
