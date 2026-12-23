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
import { SetBuilderWidget } from '../set-builder-widget/set-builder-widget';

describe(SetBuilderWidget, () => {
  it('adds up what somebody chooses', async () => {
    mountSetBuilder();

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Weatherproof/ }),
    );

    expect((await screen.findAllByText(/45/)).length).toBeGreaterThan(0);
  });

  it('sends what was chosen', async () => {
    mountSetBuilder();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for this set' }),
    );

    expect(
      await screen.findByText('The seller packs your set, and writes to you.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      { body: { answers: { total: 0 } } },
    ]);
  });

  it('says what matters', async () => {
    mountSetBuilder();

    expect((await screen.findAllByText(/0/)).length).toBeGreaterThan(0);
  });

  function mountSetBuilder({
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
    TestBed.createComponent(SetBuilderWidget);
  }
});
