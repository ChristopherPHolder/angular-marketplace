/** Things that drive, float and fly, and the parts they are made of. */
import { check, form } from '../families/asking.mjs';
import {
  builder,
  calculator,
  finder,
  plans,
  slots,
} from '../families/choosing.mjs';
import { match, ranking, scale } from '../families/numbers.mjs';
import {
  checklist,
  facts,
  records,
  steps,
  tags,
} from '../families/reading.mjs';
import { drawing, map, player, scene, season } from '../families/seeing.mjs';
import { kit } from './kit.mjs';

/** Counts until the day the car was offered: it hardly moves after that. */
const YEARLY_DISTANCE = `/** How far it was driven each year until somebody offered it. */
const yearlyDistance = (distance: number | undefined, registered: string | undefined, offered: string) => {
  if (distance === undefined || !registered) return undefined;
  const years = (Date.parse(offered) - Date.parse(registered)) / 31_557_600_000;
  return Math.round(distance / Math.max(years, 0.5) / 100) * 100;
};`;

export const VEHICLES = {
  cars: kit(
    `
First registered* | date | 2019-06-14; 2016-03-02; 2022-09-21
Mileage* | number km | 84000; 31500; 156000; 12400
Fuel* | choice | Petrol; Diesel; Hybrid; Electric
Gearbox | choice | Manual; Automatic
Power* | number kW | 96; 110; 77; 150
Engine size | number cm³ | 1498; 1968; 1199
Consumption per 100 km | number l | 6.4; 5.1; 7.8
Body | choice | Estate; Hatchback; Saloon; SUV; Convertible; Van
Doors | number | 5; 3
Seats | number | 5; 7; 4
Colour | colour | Blue; Grey; Red; Black
Next inspection due | date | 2027-02-01; 2026-08-01; 2027-11-01
Emissions class | choice | Class 6; Class 5; Class 4; Class 3; No emissions
CO₂ per km | number g | 124; 138; 0; 98
Previous owners | number | 2; 1; 3
Accident-free | yes | yes; no
Towing capacity | number kg | 1500; 1300; 1800
Takes a car in return | yes | yes; no
`,
    (fact) => ({
      'registration-check': check({
        doc: 'Tells from a number plate which car it is and whether anything stands against it.',
        title: 'Check the number plate',
        ask: 'Number plate',
        attribute: {
          name: 'registration-records',
          label: 'What the register says',
        },
        columns: 'name:Number plate|note:What the register says',
        rows: [
          'GH 210 K | First registered in June 2019. Not reported stolen, no loan on it.',
          'GH 884 T | A trailer, registered to the same owner in 2021.',
        ],
        examples: ['GH 210 K', 'GH 884 T'],
        fits: '{answer} belongs to this seller.',
        fails: '{answer} is not on this seller’s papers. Ask before you pay.',
        empty: 'The seller hasn’t given the number plate',
      }),
      'service-history': records({
        doc: 'Every visit to a workshop, with the distance on the clock.',
        title: 'Service history',
        attribute: {
          name: 'car-service-history',
          label: 'Visits to the workshop',
        },
        columns:
          'day:Day:day|work:Work|distance:On the clock:number:km|by:Workshop|cost:Cost:money',
        rows: [
          '2025-09-18 | Oil, filters and brake fluid | 79200 | Harlow & Pike | 265',
          '2024-10-02 | Front brake discs and pads | 66800 | Harlow & Pike | 412',
          '2023-09-11 | Timing belt and water pump | 54100 | Tidewater Garage | 690',
          '2022-09-05 | Oil and filters | 41500 | Tidewater Garage | 190',
        ],
        empty: 'There is no service history for this car',
        rowDoc: 'One visit to a workshop.',
      }),
      'mileage-check': scale({
        doc: 'Whether the distance on the clock is little or much for a car of its age.',
        title: 'How far has it been?',
        of: {
          entity: 'listing',
          value: `yearlyDistance(numberIn(listing.attributes['mileage']), textIn(listing.attributes['first-registered']), listing.publishedAt)`,
          with: "attributes: { mileage: 84000, 'first-registered': '2020-03-02' }, publishedAt: '2026-03-02T09:00:00Z'",
          without: 'attributes: {}',
        },
        before: YEARLY_DISTANCE,
        asks: [fact.all('Mileage'), fact.all('First registered')],
        expected: 14000,
        unit: 'km a year',
        highIs: 'bad',
        levels: [
          'Hardly driven | Ask how long it stood. Tyres and seals age without driving, too | 0',
          'Driven little | Less than most cars of this age | 8000',
          'Driven as usual | About what people drive in a year | 12000',
          'Driven a lot | Mostly long trips, if the service history is complete. That is easier on an engine than short ones | 20000',
        ],
        empty: 'The seller hasn’t given mileage and first registration',
      }),
      'wheels-and-tyres': facts({
        doc: 'Which tyres are on it, how much is left of them, and what comes with it.',
        title: 'Wheels and tyres',
        attribute: { name: 'wheels', label: 'Wheels and tyres' },
        rows: [
          'Size | 205/55 R16 91V',
          'Rims | Aluminium, 16 inches',
          'Tread in front | 5.5 mm',
          'Tread at the back | 6.0 mm',
          'Made in | Week 22 of 2023',
          'Second set | Winter tyres on steel rims, 4 mm',
        ],
        empty: 'The seller hasn’t described the tyres',
      }),
      'equipment-list': tags({
        doc: 'What this car has built in.',
        title: 'Equipment',
        attribute: { name: 'equipment', label: 'Equipment' },
        rows: [
          'Heated front seats',
          'Parking camera',
          'Adaptive cruise control',
          'Tow bar',
          'Roof rails',
          'Two-zone climate control',
          'Lane assistant',
          'Child seat anchors',
          'Phone mirroring',
        ],
        empty: 'The seller hasn’t listed any equipment',
      }),
      'emissions-label': scale({
        doc: 'Which emissions class it is in, and where it may drive because of that.',
        title: 'Emissions',
        ...fact('Emissions class'),
        example: 'Class 6',
        levels: [
          'Class 3 | Has to stay outside of most low-emission zones',
          'Class 4 | May enter some low-emission zones',
          'Class 5 | May enter most low-emission zones. Some cities plan to close them for diesels',
          'Class 6 | May drive everywhere today',
          'No emissions | May drive everywhere, also where only electric cars may',
        ],
      }),
      'running-costs': fact.asks(
        calculator({
          doc: 'What the car costs every month: fuel, insurance, tax and repairs.',
          title: 'What it costs to drive',
          fields: [
            'distance:Distance a year:km:12000:1000:60000:500',
            'consumption:Consumption per 100 km:l:6.4:1:25:0.1',
            'fuelPrice:Fuel for one litre:money:1.75:0.5:3:0.01',
            'insurance:Insurance a year:money:480:100:3000:10',
            'tax:Tax a year:money:140:0:1500:10',
            'repairs:Service and repairs a year:money:520:0:5000:20',
          ],
          results: [
            'monthly:Each month:money',
            'fuel:Of that, fuel:money',
            'perKilometre:For every kilometre:money',
          ],
          how: 'Adds up what a year costs, and divides it by months and by kilometres.',
          body: `const yearlyFuel = (distance / 100) * consumption * fuelPrice;
const year = yearlyFuel + insurance + tax + repairs;
const monthly = year / 12;
const fuel = yearlyFuel / 12;
const perKilometre = year / distance;`,
          from: fact.start('Consumption per 100 km', 'consumption'),
          hint: 'Without what the car loses in value. Ask your insurance for the exact price.',
          other: { distance: 24000 },
        }),
        'Consumption per 100 km',
      ),
      'trade-in-offer': fact.asks(
        form({
          doc: 'Offers the car somebody drives now in return for this one.',
          title: 'Give your car in return',
          text: 'Tell the seller what you drive today. They name a price for it, and you only pay the difference.',
          fields: [
            'car:Make and model:text!',
            'registered:First registered:date!',
            'distance:Kilometres on the clock:number!',
            'condition:Condition:choice!:Like new/Good/Needs work',
            'damage:Damage we should know about:long-text',
          ],
          submit: 'Ask for a price',
          done: 'The seller has your car. You hear from them within a day',
        }),
        'Takes a car in return',
      ),
      'test-drive': slots({
        doc: 'When the seller has time for a test drive.',
        title: 'Take it for a drive',
        attribute: {
          name: 'test-drive-times',
          label: 'Times for a test drive',
        },
        rows: [
          '2026-03-12 | 16:30; 17:15; 18:00',
          '2026-03-14 | 09:00; 10:00; 11:00; 14:00',
          '2026-03-17 | 17:00; 18:00',
        ],
        empty: 'There are no times for a test drive. Write to the seller',
        choose: 'Book the test drive',
        path: 'kits/cars',
        rowDoc: 'A day, and the times on it when somebody can drive.',
      }),
    }),
  ),

  motorcycles: kit(
    `
First registered* | date | 2021-04-08; 2017-05-19; 2023-03-30
Mileage* | number km | 18600; 42300; 6100
Engine size* | number cm³ | 689; 321; 1254
Power* | number kW | 54; 31; 100
Kind | choice | Naked; Tourer; Sport; Enduro; Cruiser; Scooter
Licence class | choice | A; A2; A1
Can be limited to 35 kW | yes | yes; no
Seat height | number mm | 805; 780; 870
Weight with full tank | number kg | 189; 168; 249
Tank | number l | 14; 17; 20
Consumption per 100 km | number l | 4.3; 3.6; 5.4
Final drive | choice | Chain; Belt; Shaft
ABS | yes | yes; no
Last chain kit at | number km | 15200; 30100; 5000
`,
    (fact) => ({
      'riding-position': drawing({
        doc: 'Where hands, seat and feet are, and what that does to the rider.',
        title: 'How you sit on it',
        attribute: { name: 'riding-position', label: 'Riding position' },
        rows: [
          'Handlebar | 34 | 30 | Wide and high. Your back stays almost upright.',
          'Seat | 58 | 44 | 805 mm high. Both feet reach the ground from about 1.70 m.',
          'Footpegs | 53 | 72 | Right below you, so the knees bend at a right angle.',
        ],
        empty: 'The seller hasn’t described how one sits on it',
      }),
      'licence-class': check({
        doc: 'Which licences are enough to ride it.',
        title: 'May you ride it?',
        ask: 'Your licence class',
        attribute: { name: 'licences', label: 'Licences that are enough' },
        columns: 'name:Licence|note:What to know',
        rows: [
          'A | As it is, without a limit.',
          'A2 | Limited to 35 kW. The kit is with the papers.',
        ],
        examples: ['A2', 'A'],
        fits: 'Yes, you may ride it with {answer}.',
        fails: 'No, {answer} is not enough for this one.',
      }),
      modifications: records({
        doc: 'What isn’t as it left the factory, and whether it is in the papers.',
        title: 'What was changed',
        attribute: { name: 'modifications', label: 'Modifications' },
        columns: 'part:Part|instead:Instead of|approved:In the papers:yes',
        rows: [
          'Short exhaust with its own approval | The original silencer, comes with it | yes',
          'Heated grips | Plain grips | yes',
          'Shorter number plate holder | The long original | no',
        ],
        empty: 'Everything is as it left the factory',
        rowDoc: 'Something that was changed.',
      }),
      'engine-sound': player({
        doc: 'How the engine sounds cold, warm and on the road.',
        title: 'Listen to the engine',
        kind: 'audio',
        attribute: { name: 'engine-sounds', label: 'Sound of the engine' },
        rows: [
          'Cold start | /demo/sample.wav | 0:18',
          'Idling when warm | /demo/sample.wav | 0:12',
          'Riding past at 50 km/h | /demo/sample.wav | 0:09',
        ],
        empty: 'There is no recording of the engine yet',
      }),
      'running-costs': fact.asks(
        calculator({
          doc: 'What a season on it costs: fuel, tyres, chain, insurance.',
          title: 'What a season costs',
          fields: [
            'distance:Distance a season:km:5000:500:40000:500',
            'consumption:Consumption per 100 km:l:4.3:1:12:0.1',
            'fuelPrice:Fuel for one litre:money:1.8:0.5:3:0.01',
            'tyres:A set of tyres:money:290:80:800:10',
            'tyreLife:A set lasts:km:8000:2000:20000:500',
            'insurance:Insurance a season:money:210:50:2000:10',
          ],
          results: [
            'season:The whole season:money',
            'fuel:Of that, fuel:money',
            'worn:Tyres worn off:money',
          ],
          body: `const fuel = (distance / 100) * consumption * fuelPrice;
const worn = (distance / tyreLife) * tyres;
const season = fuel + worn + insurance;`,
          from: fact.start('Consumption per 100 km', 'consumption'),
          hint: 'Without service. Sporty riding can halve the life of a tyre.',
          other: { distance: 10000 },
        }),
        'Consumption per 100 km',
      ),
      'gear-match': match({
        doc: 'Which riding gear goes with this kind of motorcycle.',
        title: 'What to wear on it',
        attribute: { name: 'gear', label: 'Riding gear for it' },
        rows: [
          'Two-piece textile suit | 95 | Upright and in any weather: this is what it is for',
          'Leather jacket with jeans | 80 | Fine in the city and on short trips',
          'One-piece racing suit | 25 | Made for crouching, uncomfortable on this one',
        ],
        verdicts: ['Choose with care', 'Most gear works', 'Any gear works'],
      }),
    }),
  ),

  boats: kit(
    `
Built in* | year | 2008; 1996; 2017
Kind | choice | Sailing yacht; Motor yacht; Open boat; Catamaran; Inflatable
Length* | number m | 10.4; 7.2; 13.1
Beam | number m | 3.4; 2.5; 4.2
Draft* | number m | 1.8; 0.6; 2.1
Hull material* | choice | Fibreglass; Steel; Aluminium; Wood
Displacement | number t | 5.6; 1.9; 11.2
Engine | choice | Inboard diesel; Outboard petrol; Electric; None
Engine power | number kW | 21; 85; 55
Engine hours | number h | 640; 1850; 210
Berths | number | 6; 2; 8
Cabins | number | 2; 1; 3
Sail area | number m² | 58; 24; 92
Fuel tank | number l | 140; 90; 300
Water tank | number l | 220; 60; 400
Lies in | text | Port Alder, in the water; Rivermouth, on land
Winter storage paid until | date | 2026-04-15; 2026-05-01
`,
    (fact) => ({
      'hull-details': facts({
        doc: 'What the hull is made of, how it was looked after, and where it is weak.',
        title: 'The hull',
        attribute: { name: 'hull', label: 'Hull' },
        rows: [
          'Built as | Solid fibreglass below the waterline, foam core above',
          'Keel | Cast iron fin, bolts checked in 2023',
          'Osmosis | None found when it was last out of the water',
          'Antifouling | Two coats, April 2025',
          'Moisture | 3 to 5 %, measured at 40 points',
        ],
        empty: 'The seller hasn’t described the hull',
      }),
      'engine-hours': scale({
        doc: 'How long the engine has run, and what that means for a boat.',
        title: 'Engine hours',
        ...fact('Engine hours'),
        unit: 'h',
        highIs: 'bad',
        levels: [
          'Barely run in | Ask why it ran so little. Standing is hard on an engine | 0',
          'Early days | A diesel has most of its life ahead | 300',
          'Middle age | Ask for injectors, impeller and heat exchanger | 1500',
          'Well used | Have a mechanic listen to it before you buy | 4000',
        ],
        empty: 'The seller hasn’t said how long the engine ran',
      }),
      'berth-finder': map({
        doc: 'Marinas with free berths deep and long enough.',
        title: 'Where it could lie',
        rows: [
          'North Mole Marina | 43.82 | -30.31 | Up to 14 m long and 2.4 m deep, 3 free',
          'Old Fishing Harbour | 43.79 | -30.38 | Up to 9 m long and 1.5 m deep, 1 free',
          'Reed Bay | 43.9 | -30.9 | Up to 12 m long and 2.0 m deep, 6 free',
        ],
      }),
      'sea-trial': slots({
        doc: 'When wind and tide allow a trial on the water.',
        title: 'Take it out',
        attribute: { name: 'sea-trial-times', label: 'Times for a sea trial' },
        rows: [
          '2026-03-14 | 09:30; 13:00',
          '2026-03-15 | 10:15; 14:00',
          '2026-03-21 | 11:00',
        ],
        empty: 'There is no date for a sea trial yet. Ask the seller',
        choose: 'Ask for this trial',
        path: 'kits/boats',
        rowDoc: 'A day with good tides, and when to cast off.',
      }),
      'rigging-list': checklist({
        doc: 'Mast, sails and ropes: what is aboard, and how old it is.',
        title: 'Rig and sails',
        attribute: { name: 'rigging', label: 'Rig and sails' },
        columns: 'name:What|there:Aboard:yes|text:How old it is',
        rows: [
          'Mainsail with two reefs | yes | From 2021, hardly stretched',
          'Furling genoa | yes | From 2016, new UV strip in 2023',
          'Spinnaker | no | The pole and the halyard are there',
          'Standing rigging | yes | Replaced in 2019',
          'Storm jib | yes | Never used',
        ],
        empty: 'The seller hasn’t said what is aboard',
      }),
      'cruising-range': fact.asks(
        calculator({
          doc: 'How far a full tank reaches at the speed somebody likes.',
          title: 'How far does it go?',
          fields: [
            'speed:Speed:kn:6:2:30:0.5',
            'usage:Fuel an hour at that speed:l:3.2:0.5:120:0.1',
            'tank:Fuel tank:l:140:10:2000:10',
            'reserve:Reserve you keep:%:20:0:50:5',
          ],
          results: [
            'range:Range:nm',
            'hours:Hours at sea:h',
            'left:Fuel left in the tank:l',
          ],
          body: `const left = (tank * reserve) / 100;
const hours = Math.round(((tank - left) / usage) * 10) / 10;
const range = Math.round(hours * speed);`,
          from: fact.start('Fuel tank', 'tank'),
          hint: 'In calm water. Against wind and waves, count on a third less.',
          other: { speed: 5, usage: 2.1 },
        }),
        'Fuel tank',
      ),
      'survey-report': records({
        doc: 'What a surveyor found, part by part.',
        title: 'Survey',
        attribute: { name: 'survey', label: 'Findings of the survey' },
        columns:
          'part:Part|finding:What was found|urgent:Before the next trip:yes',
        rows: [
          'Seacocks | Two of six are stiff, but tight | yes',
          'Rudder bearing | A little play, normal for the age | no',
          'Gas installation | Hose is past its date | yes',
          'Deck | Sounds solid when tapped, no soft spots | no',
        ],
        empty: 'Nobody has surveyed this boat yet',
        rowDoc: 'Something the surveyor wrote down.',
      }),
    }),
  ),

  trucks: kit(
    `
First registered* | date | 2020-02-11; 2017-08-24; 2023-01-16
Mileage* | number km | 412000; 688000; 96000
Kind | choice | Tractor unit; Box truck; Tipper; Flatbed; Refrigerated; Tanker
Axles* | choice | 4x2; 6x2; 6x4; 8x4
Power | number kW | 338; 235; 368
Gross weight | number kg | 18000; 26000; 40000
Payload* | number kg | 9800; 15200; 24500
Loading length | number m | 7.2; 6.1; 13.6
Pallets | number | 18; 15; 33
Tail lift | yes | yes; no
Emissions class | choice | Class 6; Class 5
Operating hours | number h | 9200; 15400; 2100
Cab | choice | Day cab; Sleeper; High sleeper
Next inspection due | date | 2026-09-01; 2026-05-01
`,
    (fact) => ({
      'load-capacity': fact.asks(
        calculator({
          doc: 'Whether a load fits, by weight and by pallets.',
          title: 'Does your load fit?',
          fields: [
            'pallets:Pallets:pieces:14:1:40:1',
            'weight:Weight of one pallet:kg:620:20:1500:10',
            'payload:Payload:kg:9800:500:30000:100',
            'places:Places for pallets:pieces:18:1:40:1',
          ],
          results: [
            'used:Payload used:%',
            'left:Still free:kg',
            'trips:Trips you need:times',
          ],
          body: `const load = pallets * weight;
const used = Math.round((load / payload) * 100);
const left = Math.max(0, payload - load);
const trips = Math.max(Math.ceil(load / payload), Math.ceil(pallets / places));`,
          from: fact.start('Payload', 'payload'),
          hint: 'Mind the load on each axle, too: heavy pallets belong in the middle.',
          other: { pallets: 22 },
        }),
        'Payload',
      ),
      'axle-layout': drawing({
        doc: 'Which axle carries, steers and drives.',
        title: 'Axles',
        attribute: { name: 'axle-layout', label: 'Axles' },
        rows: [
          'Front axle | 24 | 78 | Steers and carries 7,500 kg. Leaf springs.',
          'Drive axle | 66 | 78 | Twin tyres, 11,500 kg, air springs, differential lock.',
          'Lift axle | 78 | 78 | Goes up when empty, which saves tyres and tolls.',
        ],
        empty: 'The seller hasn’t described the axles',
      }),
      'operating-hours': scale({
        doc: 'How long the engine has run, including standing and unloading.',
        title: 'Operating hours',
        ...fact('Operating hours'),
        unit: 'h',
        highIs: 'bad',
        levels: [
          'New to the road | Usually still under warranty | 0',
          'In its best years | Regular service is all it needs | 3000',
          'Hard worker | Ask for clutch, turbo and injectors | 10000',
          'Veteran | Plan an engine overhaul into the price | 18000',
        ],
        empty: 'The seller hasn’t given the operating hours',
      }),
      'lease-calculator': calculator({
        doc: 'What leasing it costs every month.',
        title: 'Lease it',
        fields: [
          'price:Price:money:68000:5000:300000:500',
          'deposit:Down payment:money:8000:0:150000:500',
          'months:Months:months:48:12:84:6',
          'residual:Worth at the end:%:25:0:60:1',
          'interest:Interest a year:%:5.5:0:15:0.1',
        ],
        results: [
          'monthly:Each month:money',
          'end:To buy it at the end:money',
          'total:Paid over the whole time:money',
        ],
        how: 'The loss in value spread over the months, with interest on what is still open.',
        body: `const end = (price * residual) / 100;
const financed = Math.max(0, price - deposit);
const monthly = Math.max(0, financed - end) / months + ((financed + end) / 2) * (interest / 1200);
const total = deposit + monthly * months;`,
        from: { field: 'price', value: 'listing.price.amount' },
        hint: 'An example, not an offer. Without value added tax.',
        other: { months: 60 },
      }),
      'tachograph-record': records({
        doc: 'When the tachograph was calibrated, and what was read out.',
        title: 'Tachograph',
        attribute: { name: 'tachograph', label: 'Tachograph' },
        columns:
          'day:Day:day|event:What was done|distance:On the clock:number:km|by:Workshop',
        rows: [
          '2025-10-07 | Calibrated, valid for two years | 398400 | Tidewater Trucks',
          '2025-06-30 | Read out, no gaps found | 377100 | Harlow & Pike',
          '2023-10-12 | New unit, second generation | 281900 | Tidewater Trucks',
        ],
        empty: 'There is nothing about the tachograph',
        rowDoc: 'One entry about the tachograph.',
      }),
      'body-options': builder({
        doc: 'Which body goes on the chassis, with everything that costs extra.',
        title: 'Choose a body',
        rows: [
          'Body | Curtainsider | 0',
          'Body | Insulated box | 14500',
          'Body | Dropside with crane | 26800',
          'Tail lift | None | 0',
          'Tail lift | 1,500 kg, aluminium | 4200',
          'Load securing | Rails and straps | 380',
          'Load securing | Certified side walls | 1650',
        ],
        fromPrice: true,
        send: {
          what: 'body-options',
          label: 'Ask for this body',
          done: 'The seller has your choice, and answers with a date.',
        },
      }),
    }),
  ),

  'farm-machinery': kit(
    `
Built in* | year | 2016; 2009; 2021
Kind | choice | Tractor; Combine; Baler; Plough; Seed drill; Sprayer; Loader
Operating hours* | number h | 4200; 7800; 950
Power* | number kW | 103; 74; 162
Working width* | number m | 3; 6; 9
Transport width | number m | 2.55; 3
Transmission | choice | Stepless; Power shift; Manual
Front loader | yes | yes; no
Rear linkage | choice | Category 2; Category 3; Category 1
PTO speeds | tags | 540, 1000; 540, 540E, 1000
Lifting capacity | number kg | 5600; 3800; 9200
Four-wheel drive | yes | yes; no
Tyres left | percentage | 65; 40; 90
`,
    (fact) => ({
      'attachment-fit': check({
        doc: 'Whether an implement fits the linkage, the shaft and the hydraulics.',
        title: 'Does your implement fit?',
        ask: 'What would you like to attach?',
        attribute: { name: 'implements', label: 'Implements that fit' },
        columns: 'name:Implement|note:What to know',
        rows: [
          'Four furrow plough category 2 | At 103 kW, up to 30 cm deep.',
          'Seed drill 3 m category 2 | Needs 1,000 turns and one double valve.',
          'Round baler | Drawn. Two double valves and the 540 shaft.',
          'Front mower 3 m | Only with the front linkage, which isn’t on this one yet.',
        ],
        examples: ['seed drill', 'plough', 'baler'],
        fits: 'Yes, “{answer}” fits.',
        fails: 'The seller doesn’t know about “{answer}”. Ask them.',
      }),
      'working-width': scene({
        doc: 'How wide it is at work, beside something everybody knows.',
        title: 'How wide it works',
        attribute: { name: 'widths', label: 'Widths' },
        rows: ['At work | 300 | 145', 'On the road | 255 | 290'],
        beside: 'A farm gate | 400 | 120',
        empty: 'The seller hasn’t given the widths',
      }),
      'operating-hours': scale({
        doc: 'How much work it has done, for a machine of its kind.',
        title: 'Operating hours',
        ...fact('Operating hours'),
        unit: 'h',
        highIs: 'bad',
        levels: [
          'Almost new | Ask whether the warranty moves with it | 0',
          'Well run in | The big services are still to come | 1500',
          'Halfway | Clutch, pumps and front axle deserve a look | 4000',
          'Many seasons | Fine for light work. Compare the price with an overhaul | 8000',
        ],
        empty: 'The seller hasn’t given the operating hours',
      }),
      'field-demo': slots({
        doc: 'When it can be tried on a field, if the ground is dry.',
        title: 'See it on the field',
        attribute: { name: 'demo-times', label: 'Times for a demonstration' },
        rows: [
          '2026-03-18 | 08:00; 13:00',
          '2026-03-19 | 08:00; 10:30; 13:00',
          '2026-03-25 | 09:00',
        ],
        empty: 'There is no demonstration planned. Ask for one',
        choose: 'Ask for this demonstration',
        path: 'kits/farm-machinery',
        rowDoc: 'A day, and when the machine is on the field.',
      }),
      'season-planner': season({
        doc: 'In which months it earns its money, and when to service it.',
        title: 'Its year',
        attribute: { name: 'machine-year', label: 'Work by month' },
        words: ['In the shed', 'A few days', 'Busy', 'Every day'],
        rows: [
          'January | 0 | Time for the workshop',
          'February | 1 | Spreading, once the ground carries',
          'March | 3 | Seedbeds and spring sowing',
          'April | 2 | Sowing maize',
          'May | 2 | First cut of grass',
          'June | 2 | Hay and second cut',
          'July | 3 | Barley harvest, straw',
          'August | 3 | Wheat harvest, stubble',
          'September | 3 | Ploughing and winter sowing',
          'October | 2 | Maize harvest',
          'November | 1 | The last ploughing',
          'December | 0 | Wash, grease, park',
        ],
        empty: 'The seller hasn’t said when it is used',
      }),
    }),
  ),

  bicycles: kit(
    `
Kind* | choice | Road; Gravel; Mountain; City; Touring; Cargo; Children
Frame size* | number cm | 56; 52; 60
Frame material | choice | Aluminium; Carbon; Steel; Titanium
Wheel size | choice | 28 inches; 29 inches; 27.5 inches; 26 inches; 20 inches
Weight* | number kg | 9.4; 12.8; 24.5
Gears | number | 22; 12; 8
Brakes | choice | Hydraulic disc; Mechanical disc; Rim
Electric | yes | no; yes
Battery capacity left | percentage | 91; 78; 64
Range on one charge | number km | 90; 60; 120
Tyre width | number mm | 32; 28; 57
Serial number | serial-number | HT-448210-K; BR-107733-C
Bill is there | yes | yes; no
`,
    (fact) => ({
      'frame-size-finder': finder({
        doc: 'Finds the frame size for a rider from two measures and how they like to sit.',
        title: 'Which frame size is yours?',
        questions: [
          'How tall are you? | Up to 165 cm; 166 to 178 cm; 179 to 188 cm; Taller than 188 cm',
          'How long is your inside leg? | Up to 76 cm; 77 to 83 cm; 84 to 89 cm; Longer than 89 cm',
          'How do you like to sit? | Upright; A little stretched; Long and low',
        ],
        advice: [
          'A frame of 50 to 52 cm | Easy to step over, and you reach the bars without stretching.',
          'A frame of 54 to 56 cm | What most people of your height ride.',
          'A frame of 58 to 60 cm | Room for long legs. A shorter stem makes it less stretched.',
        ],
        path: 'kits/bicycles',
        linkLabel: 'Measure exactly',
      }),
      'component-list': facts({
        doc: 'Every part of it, from the fork to the pedals.',
        title: 'What it is built of',
        attribute: { name: 'components', label: 'Components' },
        rows: [
          'Fork | Carbon, tapered steerer',
          'Shifters | Two by eleven, mechanical',
          'Crankset | 50/34 teeth, 172.5 mm',
          'Cassette | 11 to 32 teeth, new in 2025',
          'Wheels | Aluminium, 24 spokes, tubeless ready',
          'Saddle | Not original, 143 mm wide',
        ],
        empty: 'The seller hasn’t listed the parts',
      }),
      'battery-health': scale({
        doc: 'How much the battery still holds, and how far that takes one.',
        title: 'Battery',
        ...fact('Battery capacity left'),
        example: 91,
        unit: '% left',
        levels: [
          'Worn out | Plan for a new battery | 0',
          'Tired | Fine for short ways. In winter it holds even less | 60',
          'Good | You notice little of its age | 75',
          'Like new | Almost everything it had when it was new | 90',
        ],
        empty: 'The seller hasn’t measured the battery',
      }),
      'gear-range': facts({
        doc: 'How light the lightest and how long the longest gear is.',
        title: 'Gears',
        attribute: { name: 'gear-range', label: 'Gear range' },
        columns: 'name:Gear|value:Metres for each turn:text|note:Good for',
        rows: [
          'Lightest | 2.3 m | Climbs up to about 12 %',
          'Middle | 4.9 m | Flat ground at 25 km/h',
          'Longest | 9.8 m | Downhill at 50 km/h without spinning',
        ],
        empty: 'The seller hasn’t described the gears',
      }),
      'ride-type-match': match({
        doc: 'What this bicycle is good for, and what not.',
        title: 'What is it good for?',
        attribute: { name: 'ride-types', label: 'What it is good for' },
        rows: [
          'Long tours on roads | 95 | Light, quick and with long gears',
          'Gravel and forest tracks | 75 | The tyres are wide enough, the fork is stiff',
          'Commuting | 70 | Fast, but without mudguards and lights',
          'Trails with roots | 20 | It has no suspension',
        ],
        verdicts: [
          'Made for one thing',
          'Good at some things',
          'An all-rounder',
        ],
      }),
    }),
  ),

  'vehicle-parts': kit(
    `
Part number* | text | OR-4471-B; KV-2290-A; TS-118-04
Maker* | choice | From the car maker; Other maker; Used original; Rebuilt
Condition* | choice | New; Used; Rebuilt; For repair
Goes where | choice | Front left; Front right; Rear; Both sides; Engine bay
Weight | weight | 3.4 kg; 0.8 kg; 21 kg
Approved for the road | yes | yes; no
Special tools needed | yes | no; yes
Deposit for the old part | money | 45; 0; 120
Fitting time | number min | 50; 20; 180
Taken from a car with | number km | 61000; 118000
`,
    (fact) => ({
      'fits-my-vehicle': check({
        doc: 'Whether the part fits a car, by make, model and year.',
        title: 'Does it fit your car?',
        ask: 'Make, model and year',
        attribute: { name: 'fits', label: 'Cars it fits' },
        columns: 'name:Car|note:What to know',
        rows: [
          'Orrin Comet 2017 | Up to chassis number 402,000 only.',
          'Orrin Comet 2018 | All engines.',
          'Orrin Comet 2019 | All engines.',
          'Kestrel Van 2014 | With the larger brakes, 312 mm.',
        ],
        examples: ['Orrin Comet 2018', 'Kestrel Van 2014'],
        fits: 'Yes, it fits the {answer}.',
        fails: 'It isn’t made for “{answer}”.',
      }),
      'exploded-diagram': drawing({
        doc: 'The part and what is around it, with numbers.',
        title: 'What belongs together',
        attribute: { name: 'diagram', label: 'Parts in the picture' },
        rows: [
          'Brake disc | 38 | 48 | 288 mm, ventilated. This is what you get.',
          'Brake pads | 60 | 40 | Replace them together with the disc.',
          'Caliper bolts | 71 | 62 | 110 Nm. Use new ones each time.',
          'Wear sensor | 57 | 71 | Only on cars from 2018.',
        ],
        empty: 'There is no drawing of this part',
      }),
      'part-number-lookup': check({
        doc: 'Finds this part under the numbers other makers gave it.',
        title: 'Compare part numbers',
        ask: 'Number on your old part',
        attribute: { name: 'same-as', label: 'Same part, other numbers' },
        columns: 'name:Number|note:From',
        rows: [
          'OR-4471-B | The number of the car maker.',
          'OR-4471-A | The older version. This one replaces it.',
          'QB 90 288 | The same disc from another maker.',
        ],
        examples: ['OR-4471-A', 'QB 90 288'],
        fits: '{answer} is the same part.',
        fails: '{answer} is a different part.',
      }),
      'old-part-return': fact.asks(
        steps({
          doc: 'How the deposit comes back for the old part.',
          title: 'Send back the old part',
          rows: [
            'Swap it | Fit the new part, and keep the box.',
            'Drain it | Let oil and brake fluid run out. Wet parts can’t travel.',
            'Pack it | Put the old part into the box, with the label on top.',
            'Hand it over | At any parcel shop, within 30 days.',
            'Get the deposit | It is back on your account five days later.',
          ],
        }),
        'Deposit for the old part',
      ),
      'fitting-service': plans({
        doc: 'What it costs to have the part fitted.',
        title: 'Have it fitted',
        per: 'once',
        choose: 'Book the fitting',
        path: 'kits/vehicle-parts/order-a-fitting',
        rows: [
          'Bring it along | 65 | You have the part and a free morning. | Fitting; Test drive',
          'All in one | 89 | We order it to the workshop. | Fitting; Test drive; Old part taken back; Two years of warranty on the work',
          'At your door | 129 | A mechanic comes with a van. | Fitting; Test drive; Old part taken back; Two years of warranty on the work; No way to the workshop',
        ],
      }),
    }),
  ),

  campers: kit(
    `
First registered* | date | 2018-05-04; 2012-06-22; 2022-04-11
Mileage* | number km | 61000; 128000; 19500
Kind | choice | Panel van; Semi-integrated; Alcove; Fully integrated; Caravan
Sleeps* | number | 2; 4; 6
Seats with belts | number | 4; 2; 5
Length | number m | 5.99; 6.9; 7.4
Height* | number m | 2.65; 2.95; 3.1
Gross weight | number kg | 3500; 4250; 3300
Payload left | number kg | 420; 610; 280
Fresh water | number l | 100; 120; 40
Heating | choice | Gas; Diesel; Electric
Battery on board | number Ah | 190; 95; 300
Solar panels | number W | 200; 0; 320
Shower and toilet | yes | yes; no
`,
    (fact) => ({
      'sleeping-layout': drawing({
        doc: 'Where the beds are, and how large.',
        title: 'Who sleeps where',
        attribute: { name: 'beds', label: 'Beds' },
        rows: [
          'Bed at the back | 74 | 46 | Across, 194 × 140 cm. The boot is below it.',
          'Dinette | 38 | 52 | Becomes a bed for a child, 160 × 80 cm.',
          'Pop-up roof | 48 | 18 | 200 × 120 cm, only up to 5 °C outside.',
        ],
        empty: 'The seller hasn’t described the beds',
      }),
      'tank-sizes': ranking({
        doc: 'How much water, gas and fuel it carries.',
        title: 'Tanks',
        what: 'Tank',
        measure: 'Litres',
        unit: 'l',
        attribute: { name: 'tanks', label: 'Tanks' },
        rows: [
          'Fresh water | 100',
          'Waste water | 92',
          'Fuel | 90',
          'Gas | 48',
          'Toilet | 18',
        ],
        empty: 'The seller hasn’t given the size of the tanks',
      }),
      'towing-match': check({
        doc: 'Whether a car may pull it.',
        title: 'Can your car pull it?',
        ask: 'Your car',
        attribute: { name: 'towed-by', label: 'Cars that may pull it' },
        columns: 'name:Car|note:What to know',
        rows: [
          'Orrin Atlas | Up to 2,000 kg. It has 650 kg to spare.',
          'Kestrel Van | Up to 2,500 kg. Easy.',
          'Orrin Comet diesel | Up to 1,500 kg. Just enough, and only with a stabiliser.',
        ],
        examples: ['Orrin Atlas', 'Kestrel Van'],
        fits: 'Yes, the {answer} may pull it.',
        fails: 'We don’t know about “{answer}”. Look at O.1 in its papers.',
      }),
      'pitch-finder': map({
        doc: 'Places to stay overnight that are large and high enough.',
        title: 'Where to stay overnight',
        rows: [
          'Lakeside meadow | 44.31 | -30.52 | Up to 8 m, water and power, 18 a night',
          'Mill at the weir | 44.08 | -30.88 | Up to 7 m, quiet, no power',
          'City harbour | 43.86 | -30.4 | Up to 10 m, ten minutes on foot to the centre',
        ],
      }),
      'off-grid-power': fact.asks(
        calculator({
          doc: 'How many days the battery lasts without a plug.',
          title: 'How long without a plug?',
          fields: [
            'fridge:Hours the fridge runs a day:h:10:0:24:1',
            'lights:Hours of light a day:h:4:0:12:0.5',
            'devices:Phones and laptops charged a day:pieces:3:0:12:1',
            'battery:Battery:Ah:190:40:600:5',
            'solar:Solar panels:W:200:0:800:10',
          ],
          results: [
            'days:Days without a plug:days',
            'used:Used each day:Ah',
            'gained:From the sun each day:Ah',
          ],
          how: 'Uses 80 % of the battery, and three good hours of sun a day.',
          body: `const used = Math.round(fridge * 4 + lights * 1.5 + devices * 4);
const gained = Math.round((solar * 3) / 12.8);
const missing = Math.max(used - gained, 0);
const days = missing ? Math.min(30, Math.round(((battery * 0.8) / missing) * 10) / 10) : 30;`,
          from: fact.start('Battery on board', 'battery'),
          hint: 'In summer. In winter the sun gives about a fifth of that.',
          other: { solar: 0 },
        }),
        'Battery on board',
        'Solar panels',
      ),
      'height-and-weight-limits': facts({
        doc: 'What to know before a bridge, a ferry or a small road.',
        title: 'Before you drive under it',
        attribute: { name: 'limits', label: 'Height and weight' },
        columns: 'name:What|value:Value|note:Why it matters',
        rows: [
          'Height with roof box | 2.88 m | Most car parks end at 2.10 m',
          'Width with mirrors | 2.42 m | Left lanes at roadworks often allow 2.10 m',
          'Gross weight | 3,500 kg | A car licence is enough',
          'Empty weight | 3,080 kg | Leaves 420 kg for people, water and bags',
        ],
        empty: 'The seller hasn’t given height and weight',
      }),
    }),
  ),

  aircraft: kit(
    `
Built in* | year | 1998; 1979; 2014
Kind | choice | Single-engine; Twin-engine; Glider; Helicopter; Ultralight
Total time* | number h | 3180; 6420; 410
Engine time since overhaul* | number h | 640; 1750; 410
Seats* | number | 4; 2; 6
Useful load | number kg | 390; 210; 620
Cruise speed | number kn | 122; 98; 174
Range | number nm | 690; 380; 1100
Fuel | choice | Avgas; Jet fuel; Car petrol; None
Airworthiness review until | date | 2026-10-30; 2026-06-12
Instrument flight | yes | yes; no
Hangared | yes | yes; no
Damage history | yes | no; yes
`,
    (fact) => ({
      'flight-hours': scale({
        doc: 'Where the engine stands between two overhauls.',
        title: 'Engine time',
        ...fact('Engine time since overhaul'),
        unit: 'h since overhaul',
        highIs: 'bad',
        levels: [
          'Fresh | Look at the overhaul papers, and who did it | 0',
          'First half | The best time to buy | 200',
          'Second half | Put money aside for every hour | 1000',
          'Overhaul ahead | Take the price of an overhaul off the offer | 1700',
        ],
        empty: 'The seller hasn’t given the engine time',
      }),
      'maintenance-log': records({
        doc: 'Checks and repairs from the logbooks.',
        title: 'From the logbooks',
        attribute: { name: 'maintenance-log', label: 'Maintenance' },
        columns: 'day:Day:day|work:Work|time:Total time:number:h|by:Signed by',
        rows: [
          '2025-11-14 | Yearly inspection, no findings | 3172 | Saint Orla Aero',
          '2025-05-03 | 50-hour check, oil and filter | 3125 | Saint Orla Aero',
          '2024-11-20 | New magnetos, both sides | 3081 | Ridge Aviation',
          '2022-08-09 | Propeller overhauled | 2904 | Ridge Aviation',
        ],
        empty: 'The logbooks aren’t online. Ask to see them',
        rowDoc: 'One entry in a logbook.',
      }),
      'avionics-list': tags({
        doc: 'What is in the panel.',
        title: 'In the panel',
        attribute: { name: 'avionics', label: 'Avionics' },
        rows: [
          'Glass cockpit, two screens',
          'Two-axis autopilot',
          'Approach-capable GPS',
          'Mode S transponder',
          'Two radios, 8.33 kHz',
          'Engine monitor',
        ],
        empty: 'The seller hasn’t listed the avionics',
      }),
      'range-map': fact.asks(
        calculator({
          doc: 'How far it gets with the people and the fuel somebody plans.',
          title: 'How far does it take you?',
          fields: [
            'people:People on board:people:2:1:6:1',
            'fuel:Fuel in the tanks:l:180:20:500:5',
            'speed:Cruise speed:kt:122:50:300:1',
            'usage:Fuel an hour:l:36:8:150:1',
            'load:Useful load:kg:390:80:1500:10',
          ],
          results: [
            'range:Range with 45 minutes in reserve:nm',
            'hours:Time in the air:h',
            'bags:Left for bags:kg',
          ],
          body: `const bags = Math.max(0, Math.round(load - people * 82 - fuel * 0.72));
const hours = Math.max(0, Math.round((fuel / usage - 0.75) * 10) / 10);
const range = Math.round(hours * speed * (people > 4 ? 0.95 : 1 - people * 0.005));`,
          from: fact.start('Cruise speed', 'speed'),
          hint: 'Without wind. Plan with the handbook of this aircraft, not with this page.',
          other: { people: 4, fuel: 120 },
        }),
        'Cruise speed',
        'Useful load',
      ),
      'inspection-dates': season({
        doc: 'What is due in which month.',
        title: 'What is due when',
        attribute: { name: 'inspection-months', label: 'Due by month' },
        words: ['Nothing', 'Small check', 'In the workshop', 'Big inspection'],
        rows: [
          'January | 0 | Flying as usual',
          'February | 0 | Flying as usual',
          'March | 1 | Database updates',
          'April | 0 | Flying as usual',
          'May | 2 | 50-hour check',
          'June | 1 | Weigh the fire extinguisher',
          'July | 0 | Flying as usual',
          'August | 0 | Flying as usual',
          'September | 1 | Emergency beacon battery',
          'October | 2 | Airworthiness review',
          'November | 3 | Yearly inspection',
          'December | 0 | Flying as usual',
        ],
        empty: 'The seller hasn’t said what is due',
      }),
    }),
  ),
};
