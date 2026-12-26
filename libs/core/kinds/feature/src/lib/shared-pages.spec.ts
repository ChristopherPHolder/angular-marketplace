import { Service, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  KindLoader,
  KindStore,
  moreOf,
} from '@marketplace/core/kinds/data-access';
import {
  PLANT_VIEWS,
  Plant,
  PlantRepositoryFake,
  plantMother,
} from '@marketplace/core/kinds/testing';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { pagesOf } from './pages-of';

@Service()
class PlantLoader extends KindLoader<Plant> {
  protected readonly repository = inject(PlantRepositoryFake);
}

@Service()
class PlantsStore extends KindStore<Plant> {
  protected readonly domain = 'garden/plants';
  protected readonly loader = inject(PlantLoader);
  protected readonly repository = inject(PlantRepositoryFake);
  protected override readonly moves = ['ready', 'sold'] as const;
  readonly plants = moreOf(PlantLoader);
}

/** It names a plant that does it good. */
const BED_VIEWS: typeof PLANT_VIEWS = {
  ...PLANT_VIEWS,
  kind: {
    ...PLANT_VIEWS.kind,
    fields: [
      ...PLANT_VIEWS.kind.fields,
      {
        name: 'note',
        label: 'Grows well with',
        kind: 'reference',
        to: 'plant',
      },
    ],
  },
};

const routes = pagesOf(
  {
    domain: 'garden/plants',
    access: 'permission',
    isAlwaysOn: true,
    store: PlantsStore,
    views: PLANT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'garden',
      title: 'Your garden',
      intro: 'What grows here.',
    },
    { page: 'detail', name: 'plant', title: 'Plant' },
    {
      page: 'detail',
      name: 'neighbours',
      title: 'Neighbours',
      views: BED_VIEWS,
      related: { views: PLANT_VIEWS, all: 'plants' },
    },
    {
      page: 'list',
      name: 'all-plants',
      title: 'All plants',
      intro: 'Every one of them.',
    },
    {
      page: 'create',
      name: 'add-a-plant',
      title: 'Add a plant',
      intro: 'It takes a minute.',
      submit: 'Plant it',
      done: 'It grows now.',
    },
  ],
);

const KEEPER = ['garden.plants.view', 'garden.plants.manage'];

describe(pagesOf, () => {
  it('has the first page at the address of the domain, and ids behind words', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'plant/:id',
      'neighbours/:id',
      'all-plants',
      'add-a-plant',
    ]);
  });

  it('leads back from a thing to the first page when there is no list', () => {
    const [first, detail] = pagesOf(
      { domain: 'garden/beds', isAlwaysOn: true, views: PLANT_VIEWS },
      [
        {
          page: 'own',
          name: 'beds',
          title: 'Beds',
          load: async () => class {},
        },
        { page: 'detail', name: 'bed', title: 'Bed' },
      ],
    );

    expect(first.path).toBe('');
    expect(detail.data?.['open'].back).toMatchObject({
      path: 'garden/beds',
      label: 'Beds',
    });
  });

  it('leads back to no form', () => {
    const [, detail] = pagesOf(
      { domain: 'garden/visits', isAlwaysOn: true, views: PLANT_VIEWS },
      [
        {
          page: 'ask',
          name: 'plan-a-visit',
          title: 'Plan a visit',
          intro: 'Choose a day.',
          submit: 'Ask for it',
          done: 'See you there.',
        },
        { page: 'detail', name: 'visit', title: 'Visit' },
      ],
    );

    expect(detail.data?.['open'].back).toBeUndefined();
  });

  it('opens nothing for people who may not look', async () => {
    const { harness } = await open('/', plantMother.list(1), []);

    expect(harness.routeNativeElement).toBeNull();
  });
});

describe('the shared pages', () => {
  it('lead from an overview to the others', async () => {
    await open('/', plantMother.list(3));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Your garden' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('link', { name: /All plants/ }),
    ).toHaveProperty('pathname', '/garden/garden/plants/all-plants');
    // It needs an id, so nobody can go there without one.
    expect(screen.queryByRole('link', { name: 'Plant' })).toBeNull();
  });

  it('list everything, and move several on at once', async () => {
    const { plants } = await open('/all-plants', [
      plantMother.build({ id: 'demo:1', name: 'Aloe', status: 'growing' }),
      plantMother.build({ id: 'demo:2', name: 'Basil', status: 'growing' }),
    ]);
    const table = await screen.findByRole('table');
    expect(within(table).getByRole('link', { name: 'Aloe' })).toHaveProperty(
      'pathname',
      '/garden/garden/plants/plant/demo:1',
    );

    for (const box of within(table).getAllByRole('checkbox', {
      name: /Aloe|Basil/,
    }))
      await userEvent.click(box);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Put on sale (2)' }),
    );

    await expect
      .poll(() => plants.all().map(({ status }) => status))
      .toEqual(['ready', 'ready']);
  });

  it('say so when there is nothing, or when it didn’t load', async () => {
    const { plants, harness } = await open('/all-plants', []);
    expect(await screen.findByText('No plants yet')).toBeInstanceOf(
      HTMLElement,
    );
    plants.refuse(500);

    await harness.navigateByUrl('/all-plants?q=x');

    expect(
      await screen.findByText(/We couldn’t load the plants/),
    ).toBeInstanceOf(HTMLElement);
  });

  it('show one, and take the next step with it', async () => {
    const { plants } = await open('/plant/demo:1', plantMother.list(3));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Aloe/ }),
    ).toBeInstanceOf(HTMLElement);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Put on sale' }),
    );

    await expect.poll(() => plants.all()[0].status).toBe('ready');
  });

  it('show what one names, instead of any others', async () => {
    await open('/neighbours/demo:1', [
      plantMother.build({ id: 'demo:1', name: 'Tomato', note: 'demo:3' }),
      plantMother.build({ id: 'demo:2', name: 'Fennel' }),
      plantMother.build({ id: 'demo:3', name: 'Basil' }),
    ]);

    await screen.findByRole('heading', { name: 'Grows well with' });

    expect(screen.getByRole('link', { name: 'Basil' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('link', { name: 'Fennel' })).toBeNull();
  });

  it('show no buttons to people who may only look', async () => {
    await open('/plant/demo:1', plantMother.list(1), ['garden.plants.view']);
    await screen.findByRole('heading', { level: 1, name: /Aloe/ });

    expect(screen.queryByRole('button', { name: 'Put on sale' })).toBeNull();
  });

  it('make a new one from what somebody fills in', async () => {
    const { plants } = await open('/add-a-plant', []);
    await screen.findByRole('heading', { level: 1, name: 'Add a plant' });

    const press = async (name: string) =>
      userEvent.click(await screen.findByRole('button', { name }));
    await fillInForm({ Name: 'Mint' });
    await press('Continue');
    await fillInForm({ Price: '4', Light: 'Shade', Height: '12' });
    await press('Continue');
    await press('Plant it');

    expect(await screen.findByText('It grows now.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(plants.all()).toMatchObject([
      { name: 'Mint', price: { amount: 4 }, height: 12, light: 'shade' },
    ]);
  });
});

async function open(
  address: string,
  all: readonly Plant[],
  permissions: readonly string[] = KEEPER,
) {
  TestBed.configureTestingModule({
    providers: [
      provideMarket({ market: 'garden' }),
      provideSignedInUser({ id: 'demo:1', name: 'Ada Field', permissions }),
      provideActionsFake(),
      provideApiClientFake(),
      provideLayouts([]),
      { provide: ErrorReporter, useValue: { report: () => undefined } },
      provideTrackerFake(),
      provideWidgetRegistryFake(),
      provideRouter([...routes, { path: '**', children: [] }]),
    ],
  });
  const plants = TestBed.inject(PlantRepositoryFake);
  plants.set(all);
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(address);
  return { plants, harness };
}
