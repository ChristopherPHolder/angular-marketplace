import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { PricePlanEditorPage } from './price-plan-editor-page';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const TABLES = {
  id: 'zone-1',
  name: 'Tables',
  color: '1',
  price: { amount: 40, currency: 'EUR' },
  places: BANQUET.parts.map(({ id }) => id),
};

describe(PricePlanEditorPage, () => {
  it('starts with a price for every place', async () => {
    const { getZones } = openEditor({ zones: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Front and back' }),
    );
    await save();

    await expect
      .poll(() => getZones().map(({ name, price }) => [name, price.amount]))
      .toEqual([
        ['At the front', 27],
        ['At the back', 20],
      ]);
    expect(screen.queryByText(/Places without a price/)).toBeNull();
  });

  it('gives chosen places a price of their own', async () => {
    const { getZones } = openEditor({ zones: [TABLES] });
    (
      await screen.findByRole('listbox', { name: 'The hall and its prices' })
    ).focus();

    await userEvent.keyboard('{Enter}');
    await userEvent.click(
      await screen.findByRole('button', { name: 'A new price' }),
    );
    await save();

    await expect.poll(() => getZones().length).toBe(2);
    expect(getZones()[1].places.length).toBeGreaterThan(0);
  });

  it('says what a full house brings while somebody types', async () => {
    openEditor({ zones: [TABLES] });
    const price = await screen.findByLabelText(/^Price/);

    await userEvent.clear(price);
    await userEvent.type(price, '50');

    await screen.findAllByText('€8,000');
  });

  it('can’t save two prices with one name', async () => {
    openEditor({
      zones: [TABLES, { ...TABLES, id: 'zone-2', name: 'Balcony', places: [] }],
    });
    const [, name] = await screen.findAllByLabelText(/^Name/);

    await userEvent.clear(name);
    await userEvent.type(name, 'Tables');

    await screen.findByText('Another price has this name');
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Save' }).disabled,
    ).toBe(true);
  });

  it('takes the prices of another evening in this hall', async () => {
    const { getZones } = openEditor(
      { zones: [] },
      { others: [{ title: 'Paper Lanterns', zones: [TABLES] }] },
    );
    await userEvent.click(
      await screen.findByText('Take the prices of another event'),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Paper Lanterns' }),
    );
    await save();

    await expect.poll(getZones).toEqual([TABLES]);
  });

  it('only shows prices to people who may not change them', async () => {
    openEditor(
      { zones: [TABLES] },
      { permissions: ['venues.price-plans.view'] },
    );

    await screen.findByText(/Changing it takes another role/);
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
    expect(screen.queryByLabelText(/^Price/)).toBeNull();
  });

  it('sends people to the hall when it has no places', async () => {
    openEditor({ zones: [] }, { plan: EMPTY_HALL });

    await screen.findByRole('link', { name: 'Draw the hall' });
  });

  async function save(): Promise<void> {
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await screen.findByText('The prices are saved.');
  }

  function openEditor(
    changes: Partial<VenueEvent>,
    {
      others = [],
      plan = BANQUET,
      permissions,
    }: Pick<VenuesSeed, 'permissions'> & {
      others?: readonly Partial<VenueEvent>[];
      plan?: typeof BANQUET;
    } = {},
  ) {
    const event = venueEventMother.build({
      id: 'demo:1',
      venueId: 'demo:1',
      sold: 0,
      ...changes,
    });
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          venues: [venueMother.build({ id: 'demo:1', plan })],
          events: [
            event,
            ...others.map((other, index) => ({
              ...event,
              id: `demo:${index + 2}`,
              ...other,
            })),
          ],
          permissions,
        }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(PricePlanEditorPage);
    return {
      getZones: () =>
        TestBed.inject(VenueEventRepositoryFake).getVenueEvents()[0].zones,
    };
  }
});
