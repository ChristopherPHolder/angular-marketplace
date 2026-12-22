/** Places to live, work, stay and build on. */
import { check } from '../families/asking.mjs';
import { calculator, days, picker, slots } from '../families/choosing.mjs';
import { chart, ranking, scale } from '../families/numbers.mjs';
import {
  checklist,
  explainer,
  facts,
  records,
  steps,
  tags,
} from '../families/reading.mjs';
import { map, scene, turn } from '../families/seeing.mjs';
import { figure } from './families/figure.mjs';
import { plan } from './families/plan.mjs';
import { kit } from './kit.mjs';

export const HOMES = {
  homes: kit(
    `
Kind* | choice | Flat; House; Terraced house; Farmhouse; Loft; Bungalow
Rooms* | number | 4; 3; 6; 2
Bedrooms* | number | 3; 2; 4; 1
Bathrooms | number | 2; 1
Floor area* | number m² | 112; 78; 186; 54
Plot size | number m² | 420; 0; 960
Floor | text | 2nd of 4; Ground floor; Attic
Built in* | year | 1968; 1908; 2014
Renovated in | year | 2019; 2005
Condition | choice | Move-in ready; Renovated; Needs renovation; New build
Heating | choice | Heat pump; Gas; District heating; Oil; Wood
Energy use a year | number kWh/m² | 78; 142; 210; 38
Monthly charges | number | 285; 190; 420
Free from | date | 2026-06-01; 2026-04-01; 2026-09-01
Outside | choices | Balcony; Terrace; Garden; Roof terrace > Terrace, Garden; Balcony
Parking | choice | Garage; Parking space; On the street
Lift | yes | no; yes
Cellar | yes | yes; no
`,
    (fact) => ({
      'floor-plan': plan({
        doc: 'The rooms, drawn to scale from what the seller measured.',
        title: 'Floor plan',
        attribute: { name: 'rooms-measured', label: 'Rooms, measured' },
        unit: 'm',
        rows: [
          'Living room | 0 | 0 | 6.2 | 4.6 | Faces south, opens onto the terrace',
          'Kitchen | 6.2 | 0 | 3.4 | 3 | Fitted in 2019, stays',
          'Bathroom | 6.2 | 3 | 3.4 | 2.4 | Window, shower and bath',
          'Hall | 0 | 4.6 | 6.2 | 1.6 | Built-in wardrobe',
          'Bedroom | 0 | 6.2 | 4 | 3.8 | Quiet, to the garden',
          'Children’s room | 4 | 6.2 | 2.8 | 3.8 | Room for a bunk bed',
          'Study | 6.8 | 6.2 | 2.8 | 3.8 | Fibre connection',
        ],
        empty: 'The seller hasn’t measured the rooms',
      }),
      'energy-rating': scale({
        doc: 'How much energy the home needs, and what that costs to heat.',
        title: 'Energy',
        ...fact('Energy use a year'),
        unit: 'kWh/m² a year',
        highIs: 'bad',
        levels: [
          'A | Little more than a warm coat. Heating costs next to nothing | 0',
          'B | Like a modern new build | 50',
          'C | Good for a house of the last 20 years | 75',
          'D | Usual for a house that was renovated once | 100',
          'E | Windows or roof could be better | 130',
          'F | Plan for insulation | 160',
          'G | Expensive to heat. Ask for the bills of the last three winters | 200',
        ],
        empty: 'The seller hasn’t given the energy use',
      }),
      neighbourhood: map({
        from: 'listing',
        doc: 'What one reaches on foot.',
        title: 'What is around it',
        attribute: { name: 'neighbourhood', label: 'What is around it' },
        rows: [
          'Bakery on the corner | 0.1 | Open on Sundays',
          'Supermarket | 0.4 | Until 22:00',
          'Linden Park | 0.6 | Playground and a pond',
          'Doctor | 0.7 | Takes new patients',
          'Tram stop | 0.3 | Line 4, every eight minutes',
        ],
      }),
      'commute-time': check({
        doc: 'How long it takes from the front door to the places people go every day.',
        title: 'How long is the way?',
        ask: 'Where do you go every day?',
        attribute: { name: 'commutes', label: 'Ways from the front door' },
        columns: 'name:Place|note:How long',
        rows: [
          'Central station | 14 minutes by tram, 18 by bicycle.',
          'University | 22 minutes by tram, 15 by bicycle.',
          'Hospital | 9 minutes by car, 25 by bus.',
          'Airport | 38 minutes by train, one change.',
        ],
        examples: ['Central station', 'University', 'Airport'],
        fits: 'To “{answer}”:',
        fails: 'Nobody has measured the way to “{answer}” yet.',
      }),
      mortgage: calculator({
        doc: 'What a loan for this home costs every month.',
        title: 'What it costs each month',
        fields: [
          'price:Price:money:385000:20000:5000000:1000',
          'savings:Your own money:money:90000:0:3000000:1000',
          'interest:Interest a year:%:3.6:0.1:12:0.1',
          'years:Paid off in:years:28:5:40:1',
          'fees:Buying costs:%:8:0:20:0.5',
        ],
        results: [
          'monthly:Each month:money',
          'loan:Borrowed:money',
          'costs:Interest over the whole time:money',
        ],
        how: 'A loan with the same payment every month until it is paid off.',
        body: `const loan = Math.max(0, price * (1 + fees / 100) - savings);
const rate = interest / 1200;
const months = years * 12;
const monthly = (loan * rate) / (1 - (1 + rate) ** -months);
const costs = monthly * months - loan;`,
        from: { field: 'price', value: 'listing.price.amount' },
        hint: 'An example, not an offer. Banks add their own fees.',
        other: { savings: 150000 },
      }),
      'open-house': slots({
        doc: 'When everybody may look around without an appointment.',
        title: 'Open house',
        attribute: { name: 'open-house-times', label: 'Open house' },
        rows: [
          '2026-03-14 | 11:00; 11:30; 12:00',
          '2026-03-15 | 14:00; 14:30; 15:00',
          '2026-03-19 | 17:30; 18:00',
        ],
        empty: 'There is no open house planned. Ask for a viewing',
        choose: 'Ask for this viewing',
        path: 'listing/viewings/book-a-viewing',
        rowDoc: 'A day when the door is open.',
      }),
      'price-per-area': figure({
        doc: 'What a square metre costs here, and in the streets around it.',
        title: 'Price for a square metre',
        value:
          "perPart(listing.price.amount, numberIn(listing.attributes['floor-area']))",
        before: `/** The price of one part of something. */
const perPart = (price: number, parts: number | undefined) =>
  parts ? Math.round(price / parts) : undefined;`,
        with: "price: { amount: 392000, currency: 'EUR' }, attributes: { 'floor-area': 112, 'usual-price-per-m': 3700 }",
        expected: 3500,
        unit: 'money',
        beside: {
          label: 'Around here',
          attribute: {
            name: 'usual-price-per-m',
            label: 'Usual price for a square metre around here',
            type: 'number',
          },
          example: 3700,
        },
        lessIsBetter: true,
        text: 'Homes with a garden, a view or a lift cost more than the average.',
        asks: [fact.all('Floor area')],
        empty: 'The seller hasn’t given the floor area',
      }),
      'virtual-tour': turn({
        doc: 'Looks around in the rooms, picture by picture.',
        title: 'Look around',
        attribute: { name: 'tour-stops', label: 'Stops of the tour' },
        rows: [
          'drawn:house:30:0 | You come in through the hall',
          'drawn:chair:30:0 | The living room, looking south',
          'drawn:plate:30:0 | The kitchen, with room for six',
          'drawn:plant:110:0 | Out onto the terrace',
        ],
        empty: 'There is no tour yet',
      }),
      'nearby-schools': map({
        from: 'listing',
        doc: 'Nurseries and schools around it, with who they take.',
        title: 'Schools nearby',
        attribute: { name: 'schools', label: 'Schools nearby' },
        rows: [
          'Linden Primary School | 0.5 | Ages 6 to 10, after-school care until 17:00',
          'Little Harbour Nursery | 0.3 | Ages 1 to 6, waiting list of three months',
          'Mill Lane School | 1.4 | Ages 10 to 18, languages and music',
        ],
      }),
      'building-facts': facts({
        doc: 'How the house is built, and what was renewed when.',
        title: 'The building',
        attribute: { name: 'building', label: 'Building' },
        rows: [
          'Walls | Brick, 36 cm, insulated in 2011',
          'Roof | Clay tiles, new in 2008',
          'Windows | Double glazing, wooden frames, 2011',
          'Wiring | Renewed in 2019',
          'Water pipes | Copper, 1995',
          'Homes in the building | 8',
        ],
        empty: 'The seller hasn’t described the building',
      }),
    }),
  ),

  'home-rentals': kit(
    `
Kind | choice | Flat; House; Room; Studio
Rooms* | number | 3; 2; 4; 1
Floor area* | number m² | 74; 52; 96; 28
Rent without charges | number | 940; 720; 1380
Charges | number | 185; 140; 240
Deposit | number | 2820; 2160; 4140
Free from* | date | 2026-05-01; 2026-04-01; 2026-06-15
Shortest stay | number months | 12; 6; 24
Furnished* | yes | no; yes
Pets | choice | On request; Allowed; Not allowed
Smoking | choice | Only outside; Allowed; Not allowed
Washing machine | choice | In the flat; In the cellar; None
Floor | text | 3rd, with lift; Ground floor; 5th, without lift
Proof of income asked for | yes | yes; no
`,
    (fact) => ({
      'move-in-date': days({
        doc: 'From when on somebody can move in.',
        title: 'When do you want to move in?',
        attribute: { name: 'lived-in', label: 'Still lived in' },
        rows: ['2026-03-01 | 2026-03-31', '2026-04-06 | 2026-04-09'],
        choose: 'Apply with these days',
        path: 'kits/home-rentals',
      }),
      'tenant-requirements': checklist({
        doc: 'What the landlord wants to see. To tick off what one has together.',
        title: 'What you need',
        ticks: true,
        attribute: { name: 'papers-asked-for', label: 'Papers asked for' },
        rows: [
          'Payslips of the last three months | Or a letter from who pays the rent',
          'Copy of your ID | Black out the number',
          'Letter from your last landlord | That the rent came on time',
          'Proof of liability insurance | Only once you move in',
        ],
        empty: 'The landlord asks for nothing in particular',
      }),
      'deposit-breakdown': fact.asks(
        calculator({
          doc: 'What has to be on the account before one gets the keys.',
          title: 'What you pay before you move in',
          fields: [
            'rent:Rent without charges:money:940:100:10000:10',
            'charges:Charges:money:185:0:3000:5',
            'months:Deposit in months of rent:months:3:0:3:1',
            'agent:Fee for the agent:money:0:0:10000:50',
          ],
          results: [
            'total:Before you get the keys:money',
            'deposit:Of that, deposit:money',
            'back:You get back when you move out:money',
          ],
          body: `const deposit = rent * months;
const total = rent + charges + deposit + agent;
const back = deposit;`,
          from: fact.start('Rent without charges', 'rent'),
          hint: 'In many places you may pay the deposit in three parts.',
          other: { months: 2 },
        }),
        'Rent without charges',
        'Charges',
      ),
      flatmates: records({
        doc: 'Who already lives there.',
        title: 'Who you would live with',
        attribute: { name: 'flatmates', label: 'Flatmates' },
        columns: 'name:Name|does:Does|likes:Likes',
        rows: [
          'Mira | Studies architecture | Cooking for everybody on Sundays',
          'Jonte | Works shifts at the harbour | Quiet mornings',
          'Pepper | Is a cat | The sunny window in the kitchen',
        ],
        empty: 'You would have it to yourself',
        rowDoc: 'Somebody who lives there.',
      }),
      'application-status': steps({
        doc: 'What happens between an application and the keys.',
        title: 'From application to keys',
        rows: [
          'You apply | With everything the landlord asks for.',
          'They look at it | Most answer within three days.',
          'You see the flat | Bring your questions, and the meter for the sofa.',
          'You sign | Read the contract at home first. Nobody may rush you.',
          'You get the keys | Write down every scratch, together and with photos.',
        ],
      }),
      'house-rules': tags({
        doc: 'What everybody in the house keeps to.',
        title: 'House rules',
        attribute: { name: 'house-rules', label: 'House rules' },
        rows: [
          'Quiet after 22:00',
          'Bicycles in the cellar',
          'Staircase cleaned in turns',
          'Barbecue only in the yard',
          'Bins out on Thursday',
        ],
        empty: 'There are no rules besides good manners',
      }),
    }),
  ),

  'commercial-property': kit(
    `
Use* | choice | Office; Shop; Warehouse; Workshop; Restaurant; Mixed
Floor area* | number m² | 640; 180; 2400
Split into units from | number m² | 120; 60; 800
Rent for a square metre* | number | 14.5; 28; 6.2
Rent a year | number | 111000; 60500; 178000
Ceiling height | number m | 3.2; 2.8; 8.4
Floor load | number kg/m² | 500; 350; 5000
Loading docks | number | 0; 1; 4
Parking spaces | number | 12; 3; 40
Built in | year | 1994; 2011; 1972
Network | choice | Fibre; Cable; None yet
Step-free | yes | yes; no
Lease until | date | 2029-12-31; 2027-06-30
`,
    (fact) => ({
      'yield-calculator': fact.asks(
        calculator({
          doc: 'What the building earns on the money put into it.',
          title: 'What it earns',
          fields: [
            'price:Price:money:1650000:50000:50000000:5000',
            'rent:Rent a year:money:111000:0:5000000:500',
            'empty:Empty on average:%:5:0:60:1',
            'costs:Costs you can’t pass on:%:12:0:60:1',
            'fees:Buying costs:%:9:0:20:0.5',
          ],
          results: [
            'net:Net yield:%',
            'gross:Gross yield:%',
            'left:Left each year:money',
          ],
          body: `const gross = Math.round((rent / price) * 10000) / 100;
const left = rent * (1 - empty / 100) * (1 - costs / 100);
const net = Math.round((left / (price * (1 + fees / 100))) * 10000) / 100;`,
          from: { field: 'price', value: 'listing.price.amount' },
          hint: 'Before interest and taxes.',
          other: { rent: 140000 },
        }),
        'Rent a year',
      ),
      'permitted-use': tags({
        doc: 'What the building may be used for.',
        title: 'What is allowed here',
        attribute: { name: 'permitted-use', label: 'Permitted use' },
        rows: [
          'Offices',
          'Medical practice',
          'Shop up to 200 m²',
          'Quiet workshop',
          'Café without a kitchen',
        ],
        empty: 'Ask the seller what is allowed here',
      }),
      'floor-split': ranking({
        doc: 'How the area is spread over floors and uses.',
        title: 'Where the space is',
        what: 'Part of the building',
        measure: 'Area',
        unit: 'm²',
        attribute: { name: 'floor-split', label: 'Areas' },
        rows: [
          'Offices, 1st floor | 260',
          'Offices, 2nd floor | 190',
          'Shop, ground floor | 120',
          'Storage, cellar | 50',
          'Entrance and stairs | 20',
        ],
        empty: 'The seller hasn’t split up the area',
      }),
      'current-tenants': records({
        doc: 'Who rents there today, and until when.',
        title: 'Who is in there',
        attribute: { name: 'tenants', label: 'Tenants' },
        columns:
          'tenant:Tenant|area:Area:number:m²|rent:Rent a year:money|until:Until:day',
        rows: [
          'Marrowby Architects | 260 | 48400 | 2029-12-31',
          'Dental practice | 190 | 41000 | 2031-03-31',
          'Tarnwick Bakery | 120 | 21600 | 2027-06-30',
        ],
        empty: 'It is empty and ready to move in',
        rowDoc: 'Somebody who rents a part of it.',
      }),
      footfall: chart({
        doc: 'How many people walk past, hour by hour.',
        title: 'People walking past',
        measure: 'People an hour',
        axis: 'Time',
        attribute: { name: 'footfall', label: 'People an hour' },
        rows: [
          '08:00 | 310',
          '10:00 | 420',
          '12:00 | 980',
          '14:00 | 640',
          '16:00 | 870',
          '18:00 | 1120',
          '20:00 | 260',
        ],
        empty: 'Nobody has counted yet',
      }),
    }),
  ),

  land: kit(
    `
Kind* | choice | Building plot; Field; Meadow; Forest; Vineyard; Orchard
Area* | number m² | 860; 14200; 52000
May be built on* | choice | Yes; After a change of plan; No
Built-up share allowed | percentage | 35; 0; 60
Floors allowed | number | 2; 0; 3
Slope | percentage | 4; 1; 18
Street in front | choice | Finished; Gravel track; None
Frontage | number m | 24; 110
Soil points | number | 62; 48; 71
Leased until | date | 2026-10-31; 2028-10-31
Trees protected | yes | no; yes
`,
    () => ({
      'plot-map': map({
        from: 'listing',
        doc: 'Where the plot is, and how far everything else.',
        title: 'Where it lies',
        attribute: { name: 'around-the-plot', label: 'Around the plot' },
        rows: [
          'Village centre | 0.8 | Shop, school, bus',
          'Next water main | 0.05 | In the street',
          'Main road | 1.6 | Not to be heard',
          'Nature reserve | 0.4 | Nobody will build there',
        ],
      }),
      'soil-report': facts({
        doc: 'What is under the grass, and what that means for a cellar.',
        title: 'The soil',
        attribute: { name: 'soil', label: 'Soil' },
        columns: 'name:What|value:Found|note:What that means',
        rows: [
          'Top layer | 40 cm loam | Good for a garden',
          'Below | Gravel and sand | Carries a house without piles',
          'Ground water | At 3.1 m | A cellar stays dry with a normal seal',
          'Radon | Low | Nothing to do',
          'Old waste | None found | Checked at four places in 2024',
        ],
        empty: 'Nobody has examined the soil yet',
      }),
      'building-rights': explainer({
        doc: 'What the local plan allows on it.',
        title: 'What you may build',
        attribute: { name: 'building-rights', label: 'Building rights' },
        rows: [
          'How large | 35 % of the plot, so a house of about 150 m² on the ground.',
          'How high | Two full floors and a roof, up to 9.5 m.',
          'Which roof | Pitched between 25 and 45 degrees, red or grey.',
          'How close | Three metres to every neighbour, five to the street.',
          'What for | Living, and work that doesn’t disturb: a practice or an office.',
        ],
        empty: 'Ask the municipality what is allowed here',
      }),
      utilities: checklist({
        doc: 'What is already connected, and what still has to be laid.',
        title: 'What is connected',
        attribute: { name: 'utilities', label: 'Utilities' },
        columns: 'name:What|there:Connected:yes|text:Note',
        rows: [
          'Water | yes | In the street, 5 m to the plot',
          'Power | yes | Box at the corner',
          'Sewer | yes | At 2.4 m',
          'Gas | no | Not planned',
          'Fibre | no | Coming in autumn',
        ],
        empty: 'The seller hasn’t said what is connected',
      }),
      boundaries: plan({
        doc: 'The plot and what stands on it, drawn to scale.',
        title: 'The edges of the plot',
        attribute: { name: 'boundaries', label: 'Plot, measured' },
        unit: 'm',
        rows: [
          'Building area | 4 | 6 | 16 | 14 | Here the house may stand',
          'Garden | 0 | 20 | 24 | 15.8 | Old apple trees along the fence',
          'Drive | 20 | 0 | 4 | 20 | The neighbour behind may use it, too',
          'Front garden | 0 | 0 | 20 | 6 | Has to stay green',
        ],
        empty: 'The seller hasn’t measured the plot',
      }),
    }),
  ),

  'holiday-homes': kit(
    `
Kind* | choice | House; Flat; Cabin; Houseboat; Farm; Treehouse
Guests* | number | 6; 2; 4; 10
Bedrooms* | number | 3; 1; 2; 5
Beds | number | 4; 1; 3; 8
Bathrooms | number | 2; 1
Shortest stay | number nights | 3; 2; 7
Arrival from | time | 16:00; 15:00
Departure until | time | 10:00; 11:00
Cleaning | number | 85; 45; 140
Dogs | choice | Welcome; On request; Not allowed
View | choice | Sea; Mountains; Forest; Town; Garden
To the water | number m | 350; 40; 2800
Host answers in | number h | 3; 1; 12
`,
    (fact) => ({
      'stay-calendar': days({
        doc: 'Which nights are free.',
        title: 'Pick your nights',
        attribute: { name: 'booked-nights', label: 'Booked nights' },
        rows: [
          '2026-03-20 | 2026-03-27',
          '2026-04-03 | 2026-04-12',
          '2026-05-01 | 2026-05-04',
        ],
        choose: 'Ask for these nights',
        path: 'kits/holiday-homes',
      }),
      'guest-picker': fact.asks(
        calculator({
          doc: 'Whether everybody has a place to sleep.',
          title: 'Who is coming?',
          fields: [
            'adults:Adults:people:2:1:16:1',
            'children:Children:people:2:0:10:1',
            'babies:Babies in a cot:people:0:0:3:1',
            'places:Places to sleep:places:6:1:20:1',
          ],
          results: [
            'left:Places left:places',
            'guests:Guests who count:people',
            'bedding:Sets of bedding you need:sets',
          ],
          body: `const guests = adults + children;
const left = Math.max(0, places - guests);
const bedding = guests + babies;`,
          from: fact.start('Guests', 'places'),
          hint: 'Babies up to two years don’t count. A cot is on request.',
          other: { adults: 4 },
        }),
        'Guests',
      ),
      amenities: tags({
        doc: 'What is there, so it doesn’t have to be in the suitcase.',
        title: 'What is there',
        attribute: { name: 'amenities', label: 'Amenities' },
        rows: [
          'Fast internet',
          'Fireplace, with wood',
          'Dishwasher',
          'Washing machine',
          'Terrace with barbecue',
          'Towels and bedding',
          'Cot and high chair',
          'Four bicycles',
        ],
        empty: 'The host hasn’t listed what is there',
      }),
      'sleeping-arrangement': records({
        doc: 'Which beds stand in which room.',
        title: 'Where you sleep',
        attribute: { name: 'bedrooms-described', label: 'Beds by room' },
        columns: 'room:Room|beds:Beds|note:Good to know',
        rows: [
          'Upstairs, sea side | One double bed, 180 cm | Door to the balcony',
          'Upstairs, garden side | Two single beds | Can be pushed together',
          'Gallery | One sofa bed, 140 cm | Steep stairs, not for small children',
        ],
        empty: 'The host hasn’t described the bedrooms',
        rowDoc: 'One room, and the beds in it.',
      }),
      'cancellation-terms': steps({
        doc: 'How much comes back when plans change, and until when.',
        title: 'If you can’t come',
        attribute: { name: 'cancellation', label: 'Cancellation' },
        columns: 'when:When|title:What you get back|text:How it works',
        rows: [
          'Up to 30 days before | Everything | Cancel here. The money is back within five days.',
          'Up to 14 days before | Half of it | The host keeps the other half.',
          'Later than that | The cleaning fee | Ask the host anyway: if somebody else comes, you get more.',
        ],
        empty: 'Ask the host what happens if you can’t come',
      }),
      'nightly-price': fact.asks(
        calculator({
          doc: 'What the whole stay costs, with cleaning and tax.',
          title: 'What the stay costs',
          fields: [
            'nights:Nights:nights:7:1:60:1',
            'price:For one night:money:140:10:5000:1',
            'guests:Guests:people:4:1:16:1',
            'cleaning:Cleaning:money:85:0:500:5',
            'tax:Visitor’s tax for a guest and night:money:2.5:0:10:0.1',
            'weekly:Less from a week on:%:10:0:50:1',
          ],
          results: [
            'total:For the whole stay:money',
            'perPerson:For each of you:money',
            'saved:Saved by staying a week:money',
          ],
          body: `const saved = nights >= 7 ? (nights * price * weekly) / 100 : 0;
const total = nights * price - saved + cleaning + nights * guests * tax;
const perPerson = total / guests;`,
          from: { field: 'price', value: 'listing.price.amount' },
          hint: 'Prices change with the season. The exact price comes with the request.',
          other: { nights: 3 },
        }),
        'Cleaning',
      ),
      'local-tips': map({
        from: 'listing',
        doc: 'Where the host goes on a free day.',
        title: 'Tips from your host',
        attribute: { name: 'local-tips', label: 'Tips from the host' },
        rows: [
          'Smokehouse at the pier | 1.1 | Fish from the morning, closed on Mondays',
          'Swimming place without a name | 0.6 | Follow the path behind the red barn',
          'Market in the old town | 4.2 | Saturdays until noon, bring cash',
          'Lighthouse | 6.5 | Go up for the sunset',
        ],
      }),
    }),
  ),

  'parking-and-storage': kit(
    `
Kind* | choice | Garage; Parking space; Storage room; Container; Hall
Length* | number cm | 520; 300; 610
Width* | number cm | 275; 200; 245
Height* | number cm | 210; 240; 250
Power socket | yes | yes; no
Charging station | yes | no; yes
Dry | yes | yes; no
Heated | yes | no; yes
Free from | date | 2026-04-01; 2026-03-15
Shortest rental | number months | 3; 1; 12
Entrance | choice | Remote control; Key; Code; Staffed
`,
    () => ({
      'access-hours': records({
        doc: 'When one gets in, and how.',
        title: 'When you get in',
        attribute: { name: 'access-hours', label: 'Access' },
        columns: 'days:Days|hours:Hours|how:How you get in',
        rows: [
          'Monday to Friday | 05:30 to 23:00 | With your code at the gate',
          'Saturday | 07:00 to 23:00 | With your code at the gate',
          'Sunday and holidays | 08:00 to 20:00 | Ring the bell, somebody is there',
        ],
        empty: 'Ask when you get in',
        rowDoc: 'Some days, and when it is open on them.',
      }),
      'space-dimensions': check({
        doc: 'What fits in, from a small car to the things of a whole flat.',
        title: 'Will it fit?',
        ask: 'What do you want to put there?',
        attribute: { name: 'holds', label: 'What fits in' },
        columns: 'name:What|note:How well',
        rows: [
          'Small car | With 80 cm to spare on each side.',
          'Estate car | Yes, but fold in the mirrors.',
          'Motorcycle | Two of them, side by side.',
          'Furniture of a two-room flat | Stacked up to the ceiling.',
          'Bicycles | Up to nine.',
        ],
        examples: ['estate car', 'motorcycle', 'furniture'],
        fits: 'Yes, “{answer}” fits.',
        fails: 'We aren’t sure about “{answer}”. Measure it, and ask.',
      }),
      'security-features': tags({
        doc: 'What keeps things safe there.',
        title: 'How it is secured',
        icon: 'lock',
        attribute: { name: 'security', label: 'Security' },
        rows: [
          'Cameras at the entrance',
          'Own steel door',
          'Alarm to a control room',
          'Light all night',
          'Smoke detectors',
        ],
        empty: 'The owner hasn’t said how it is secured',
      }),
      'height-limits': scene({
        doc: 'How high the way in is, beside a car everybody knows.',
        title: 'How high is it?',
        attribute: { name: 'clearances', label: 'Clearances' },
        rows: ['Gate | 240 | 200', 'Inside | 275 | 210'],
        beside: 'An estate car | 182 | 151',
        empty: 'The owner hasn’t measured the height',
      }),
      'contract-length': picker({
        doc: 'How long somebody wants to rent, and what that saves.',
        title: 'For how long?',
        rows: [
          'Month by month | Ends whenever you like, with two weeks’ notice',
          'Six months | 5 % less each month',
          'One year | 10 % less each month',
          'Three years | 15 % less, and the price can’t rise',
        ],
        path: 'kits/parking-and-storage',
        next: 'Ask for the space',
      }),
    }),
  ),
};
