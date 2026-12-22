/** An attribute only a kit asks for, with a value that shows what it can do. */
export interface KitAttribute {
  readonly name: string;
  readonly options?: readonly string[];
  readonly example?: unknown;
  /** The same of other listings, in the same order: all second ones belong together. */
  readonly others?: readonly unknown[];
}

/**
 * By kit: what its widgets look for in a listing, besides the market's own catalog.
 * Under `listing` is what any kind of listing may have.
 */
export const KIT_ATTRIBUTES: Readonly<Record<string, readonly KitAttribute[]>> =
  {
    listing: [
      {
        name: 'documents',
        example: [
          'Bill of sale | Who bought it first, and when | 2',
          'Manual | Everything it can do, in four languages | 148',
          'Warranty card | Covered until March 2028 | 1',
          'Inspection report | 42 points, two small remarks | 6',
        ],
      },
      {
        name: 'ownership',
        example: [
          '2017-04-12 | First owner | Bought new, used on weekends',
          '2020-09-03 | Second owner | Daily use in the city',
          '2023-06-21 | The seller | Hardly used, kept indoors',
        ],
      },
      {
        name: 'service-history',
        example: [
          '2025-11-08 | Yearly service | Harlow & Pike | 240',
          '2025-02-19 | Worn parts replaced | Harlow & Pike | 385',
          '2023-10-30 | Yearly service | Tidewater Workshop | 210',
          '2022-03-14 | Repair after a scratch | Tidewater Workshop | 95',
        ],
      },
      { name: 'market-price', example: 1000 },
      {
        name: 'price-history',
        example: [
          'January | 2490',
          'February | 2490',
          'March | 2350',
          'April | 2290',
          'May | 2290',
          'June | 2190',
        ],
      },
      {
        name: 'viewing-times',
        example: [
          '2026-03-14 | 10:00; 10:30; 11:00',
          '2026-03-16 | 17:00; 17:45; 18:30; 19:15',
          '2026-03-17 | 08:30; 12:15',
          '2026-03-21 | 10:00; 14:00; 15:30',
        ],
      },
      {
        name: 'condition',
        options: ['For parts', 'Used', 'Good', 'Like new', 'New'],
        example: 'Good',
      },
      {
        name: 'checks',
        example: [
          'Inspected on 42 points | Two small remarks, nothing that needs repair | Orrin Test House | 2026-02-11',
          'Serial number checked | Not reported as stolen | Orrin Test House | 2026-02-11',
          'Safe to use | Passed the electrical test | Harlow & Pike | 2026-01-20',
        ],
      },
      {
        name: 'taken-days',
        example: ['2026-03-12 | 2026-03-16', '2026-03-27 | 2026-03-29'],
      },
      {
        name: 'variants',
        example: [
          'Colour=Moss #6b7d4f; Size=M | 4 | 1',
          'Colour=Moss #6b7d4f; Size=L | 0 | 1',
          'Colour=Sand #d8c3a5; Size=M | 2 | 2',
          'Colour=Sand #d8c3a5; Size=L | 7 | 2',
          'Colour=Ink #26313f; Size=M | 3 | 3',
        ],
      },
      {
        name: 'around-here',
        example: [
          'Central station | 1.2 | Trains every ten minutes',
          'Old market | 0.6 | Parking next to it',
          'Ring road | 3.4 | Exit 12',
        ],
      },
      {
        name: 'delivers-to',
        example: [
          'Northford 48100 | Brought to your door, 2 to 3 days',
          'Eastmere 48220 | Brought to your door, 3 to 4 days',
          'Lower Quay 48900 | Only to pick up, about 25 km from here',
        ],
      },
    ],
    cars: [
      {
        name: 'first-registered',
        example: '2019-06-14',
        others: ['2016-03-02', '2022-09-21'],
      },
      { name: 'mileage', example: 84000, others: [31500, 156000, 12400] },
      {
        name: 'fuel',
        example: 'Petrol',
        others: ['Diesel', 'Hybrid', 'Electric'],
      },
      { name: 'gearbox', example: 'Manual', others: ['Automatic'] },
      { name: 'power', example: 96, others: [110, 77, 150] },
      { name: 'engine-size', example: 1498, others: [1968, 1199] },
      { name: 'consumption-per-100-km', example: 6.4, others: [5.1, 7.8] },
      {
        name: 'body',
        example: 'Estate',
        others: ['Hatchback', 'Saloon', 'SUV', 'Convertible', 'Van'],
      },
      { name: 'doors', example: 5, others: [3] },
      { name: 'seats', example: 5, others: [7, 4] },
      { name: 'colour', example: 'Blue', others: ['Grey', 'Red', 'Black'] },
      {
        name: 'next-inspection-due',
        example: '2027-02-01',
        others: ['2026-08-01', '2027-11-01'],
      },
      {
        name: 'emissions-class',
        example: 'Class 6',
        others: ['Class 5', 'Class 4', 'Class 3', 'No emissions'],
      },
      { name: 'co-per-km', example: 124, others: [138, 0, 98] },
      { name: 'previous-owners', example: 2, others: [1, 3] },
      { name: 'accident-free', example: true, others: [false] },
      { name: 'towing-capacity', example: 1500, others: [1300, 1800] },
      { name: 'takes-a-car-in-return', example: true, others: [false] },
      {
        name: 'registration-records',
        example: [
          'GH 210 K | First registered in June 2019. Not reported stolen, no loan on it.',
          'GH 884 T | A trailer, registered to the same owner in 2021.',
        ],
      },
      {
        name: 'car-service-history',
        example: [
          '2025-09-18 | Oil, filters and brake fluid | 79200 | Harlow & Pike | 265',
          '2024-10-02 | Front brake discs and pads | 66800 | Harlow & Pike | 412',
          '2023-09-11 | Timing belt and water pump | 54100 | Tidewater Garage | 690',
          '2022-09-05 | Oil and filters | 41500 | Tidewater Garage | 190',
        ],
      },
      {
        name: 'wheels',
        example: [
          'Size | 205/55 R16 91V',
          'Rims | Aluminium, 16 inches',
          'Tread in front | 5.5 mm',
          'Tread at the back | 6.0 mm',
          'Made in | Week 22 of 2023',
          'Second set | Winter tyres on steel rims, 4 mm',
        ],
      },
      {
        name: 'equipment',
        example: [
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
      },
      {
        name: 'test-drive-times',
        example: [
          '2026-03-12 | 16:30; 17:15; 18:00',
          '2026-03-14 | 09:00; 10:00; 11:00; 14:00',
          '2026-03-17 | 17:00; 18:00',
        ],
      },
    ],
    motorcycles: [
      {
        name: 'first-registered',
        example: '2021-04-08',
        others: ['2017-05-19', '2023-03-30'],
      },
      { name: 'mileage', example: 18600, others: [42300, 6100] },
      { name: 'engine-size', example: 689, others: [321, 1254] },
      { name: 'power', example: 54, others: [31, 100] },
      {
        name: 'kind',
        example: 'Naked',
        others: ['Tourer', 'Sport', 'Enduro', 'Cruiser', 'Scooter'],
      },
      { name: 'licence-class', example: 'A', others: ['A2', 'A1'] },
      { name: 'can-be-limited-to-35-kw', example: true, others: [false] },
      { name: 'seat-height', example: 805, others: [780, 870] },
      { name: 'weight-with-full-tank', example: 189, others: [168, 249] },
      { name: 'tank', example: 14, others: [17, 20] },
      { name: 'consumption-per-100-km', example: 4.3, others: [3.6, 5.4] },
      { name: 'final-drive', example: 'Chain', others: ['Belt', 'Shaft'] },
      { name: 'abs', example: true, others: [false] },
      { name: 'last-chain-kit-at', example: 15200, others: [30100, 5000] },
      {
        name: 'riding-position',
        example: [
          'Handlebar | 34 | 30 | Wide and high. Your back stays almost upright.',
          'Seat | 58 | 44 | 805 mm high. Both feet reach the ground from about 1.70 m.',
          'Footpegs | 53 | 72 | Right below you, so the knees bend at a right angle.',
        ],
      },
      {
        name: 'licences',
        example: [
          'A | As it is, without a limit.',
          'A2 | Limited to 35 kW. The kit is with the papers.',
        ],
      },
      {
        name: 'modifications',
        example: [
          'Short exhaust with its own approval | The original silencer, comes with it | yes',
          'Heated grips | Plain grips | yes',
          'Shorter number plate holder | The long original | no',
        ],
      },
      {
        name: 'engine-sounds',
        example: [
          'Cold start | /demo/sample.wav | 0:18',
          'Idling when warm | /demo/sample.wav | 0:12',
          'Riding past at 50 km/h | /demo/sample.wav | 0:09',
        ],
      },
      {
        name: 'gear',
        example: [
          'Two-piece textile suit | 95 | Upright and in any weather: this is what it is for',
          'Leather jacket with jeans | 80 | Fine in the city and on short trips',
          'One-piece racing suit | 25 | Made for crouching, uncomfortable on this one',
        ],
      },
    ],
    boats: [
      { name: 'built-in', example: 2008, others: [1996, 2017] },
      {
        name: 'kind',
        example: 'Sailing yacht',
        others: ['Motor yacht', 'Open boat', 'Catamaran', 'Inflatable'],
      },
      { name: 'length', example: 10.4, others: [7.2, 13.1] },
      { name: 'beam', example: 3.4, others: [2.5, 4.2] },
      { name: 'draft', example: 1.8, others: [0.6, 2.1] },
      {
        name: 'hull-material',
        example: 'Fibreglass',
        others: ['Steel', 'Aluminium', 'Wood'],
      },
      { name: 'displacement', example: 5.6, others: [1.9, 11.2] },
      {
        name: 'engine',
        example: 'Inboard diesel',
        others: ['Outboard petrol', 'Electric', 'None'],
      },
      { name: 'engine-power', example: 21, others: [85, 55] },
      { name: 'engine-hours', example: 640, others: [1850, 210] },
      { name: 'berths', example: 6, others: [2, 8] },
      { name: 'cabins', example: 2, others: [1, 3] },
      { name: 'sail-area', example: 58, others: [24, 92] },
      { name: 'fuel-tank', example: 140, others: [90, 300] },
      { name: 'water-tank', example: 220, others: [60, 400] },
      {
        name: 'lies-in',
        example: 'Port Alder, in the water',
        others: ['Rivermouth, on land'],
      },
      {
        name: 'winter-storage-paid-until',
        example: '2026-04-15',
        others: ['2026-05-01'],
      },
      {
        name: 'hull',
        example: [
          'Built as | Solid fibreglass below the waterline, foam core above',
          'Keel | Cast iron fin, bolts checked in 2023',
          'Osmosis | None found when it was last out of the water',
          'Antifouling | Two coats, April 2025',
          'Moisture | 3 to 5 %, measured at 40 points',
        ],
      },
      {
        name: 'sea-trial-times',
        example: [
          '2026-03-14 | 09:30; 13:00',
          '2026-03-15 | 10:15; 14:00',
          '2026-03-21 | 11:00',
        ],
      },
      {
        name: 'rigging',
        example: [
          'Mainsail with two reefs | yes | From 2021, hardly stretched',
          'Furling genoa | yes | From 2016, new UV strip in 2023',
          'Spinnaker | no | The pole and the halyard are there',
          'Standing rigging | yes | Replaced in 2019',
          'Storm jib | yes | Never used',
        ],
      },
      {
        name: 'survey',
        example: [
          'Seacocks | Two of six are stiff, but tight | yes',
          'Rudder bearing | A little play, normal for the age | no',
          'Gas installation | Hose is past its date | yes',
          'Deck | Sounds solid when tapped, no soft spots | no',
        ],
      },
    ],
    trucks: [
      {
        name: 'first-registered',
        example: '2020-02-11',
        others: ['2017-08-24', '2023-01-16'],
      },
      { name: 'mileage', example: 412000, others: [688000, 96000] },
      {
        name: 'kind',
        example: 'Tractor unit',
        others: ['Box truck', 'Tipper', 'Flatbed', 'Refrigerated', 'Tanker'],
      },
      { name: 'axles', example: '4x2', others: ['6x2', '6x4', '8x4'] },
      { name: 'power', example: 338, others: [235, 368] },
      { name: 'gross-weight', example: 18000, others: [26000, 40000] },
      { name: 'payload', example: 9800, others: [15200, 24500] },
      { name: 'loading-length', example: 7.2, others: [6.1, 13.6] },
      { name: 'pallets', example: 18, others: [15, 33] },
      { name: 'tail-lift', example: true, others: [false] },
      { name: 'emissions-class', example: 'Class 6', others: ['Class 5'] },
      { name: 'operating-hours', example: 9200, others: [15400, 2100] },
      { name: 'cab', example: 'Day cab', others: ['Sleeper', 'High sleeper'] },
      {
        name: 'next-inspection-due',
        example: '2026-09-01',
        others: ['2026-05-01'],
      },
      {
        name: 'axle-layout',
        example: [
          'Front axle | 24 | 78 | Steers and carries 7,500 kg. Leaf springs.',
          'Drive axle | 66 | 78 | Twin tyres, 11,500 kg, air springs, differential lock.',
          'Lift axle | 78 | 78 | Goes up when empty, which saves tyres and tolls.',
        ],
      },
      {
        name: 'tachograph',
        example: [
          '2025-10-07 | Calibrated, valid for two years | 398400 | Tidewater Trucks',
          '2025-06-30 | Read out, no gaps found | 377100 | Harlow & Pike',
          '2023-10-12 | New unit, second generation | 281900 | Tidewater Trucks',
        ],
      },
    ],
    'farm-machinery': [
      { name: 'built-in', example: 2016, others: [2009, 2021] },
      {
        name: 'kind',
        example: 'Tractor',
        others: [
          'Combine',
          'Baler',
          'Plough',
          'Seed drill',
          'Sprayer',
          'Loader',
        ],
      },
      { name: 'operating-hours', example: 4200, others: [7800, 950] },
      { name: 'power', example: 103, others: [74, 162] },
      { name: 'working-width', example: 3, others: [6, 9] },
      { name: 'transport-width', example: 2.55, others: [3] },
      {
        name: 'transmission',
        example: 'Stepless',
        others: ['Power shift', 'Manual'],
      },
      { name: 'front-loader', example: true, others: [false] },
      {
        name: 'rear-linkage',
        example: 'Category 2',
        others: ['Category 3', 'Category 1'],
      },
      {
        name: 'pto-speeds',
        example: ['540', '1000'],
        others: [['540', '540E', '1000']],
      },
      { name: 'lifting-capacity', example: 5600, others: [3800, 9200] },
      { name: 'four-wheel-drive', example: true, others: [false] },
      { name: 'tyres-left', example: 65, others: [40, 90] },
      {
        name: 'implements',
        example: [
          'Four furrow plough category 2 | At 103 kW, up to 30 cm deep.',
          'Seed drill 3 m category 2 | Needs 1,000 turns and one double valve.',
          'Round baler | Drawn. Two double valves and the 540 shaft.',
          'Front mower 3 m | Only with the front linkage, which isn’t on this one yet.',
        ],
      },
      {
        name: 'widths',
        example: ['At work | 300 | 145', 'On the road | 255 | 290'],
      },
      {
        name: 'demo-times',
        example: [
          '2026-03-18 | 08:00; 13:00',
          '2026-03-19 | 08:00; 10:30; 13:00',
          '2026-03-25 | 09:00',
        ],
      },
      {
        name: 'machine-year',
        example: [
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
      },
    ],
    bicycles: [
      {
        name: 'kind',
        example: 'Road',
        others: ['Gravel', 'Mountain', 'City', 'Touring', 'Cargo', 'Children'],
      },
      { name: 'frame-size', example: 56, others: [52, 60] },
      {
        name: 'frame-material',
        example: 'Aluminium',
        others: ['Carbon', 'Steel', 'Titanium'],
      },
      {
        name: 'wheel-size',
        example: '28 inches',
        others: ['29 inches', '27.5 inches', '26 inches', '20 inches'],
      },
      { name: 'weight', example: 9.4, others: [12.8, 24.5] },
      { name: 'gears', example: 22, others: [12, 8] },
      {
        name: 'brakes',
        example: 'Hydraulic disc',
        others: ['Mechanical disc', 'Rim'],
      },
      { name: 'electric', example: false, others: [true] },
      { name: 'battery-capacity-left', example: 91, others: [78, 64] },
      { name: 'range-on-one-charge', example: 90, others: [60, 120] },
      { name: 'tyre-width', example: 32, others: [28, 57] },
      {
        name: 'serial-number',
        example: 'HT-448210-K',
        others: ['BR-107733-C'],
      },
      { name: 'bill-is-there', example: true, others: [false] },
      {
        name: 'components',
        example: [
          'Fork | Carbon, tapered steerer',
          'Shifters | Two by eleven, mechanical',
          'Crankset | 50/34 teeth, 172.5 mm',
          'Cassette | 11 to 32 teeth, new in 2025',
          'Wheels | Aluminium, 24 spokes, tubeless ready',
          'Saddle | Not original, 143 mm wide',
        ],
      },
      {
        name: 'gear-range',
        example: [
          'Lightest | 2.3 m | Climbs up to about 12 %',
          'Middle | 4.9 m | Flat ground at 25 km/h',
          'Longest | 9.8 m | Downhill at 50 km/h without spinning',
        ],
      },
      {
        name: 'ride-types',
        example: [
          'Long tours on roads | 95 | Light, quick and with long gears',
          'Gravel and forest tracks | 75 | The tyres are wide enough, the fork is stiff',
          'Commuting | 70 | Fast, but without mudguards and lights',
          'Trails with roots | 20 | It has no suspension',
        ],
      },
    ],
    'vehicle-parts': [
      {
        name: 'part-number',
        example: 'OR-4471-B',
        others: ['KV-2290-A', 'TS-118-04'],
      },
      {
        name: 'maker',
        example: 'From the car maker',
        others: ['Other maker', 'Used original', 'Rebuilt'],
      },
      {
        name: 'condition',
        example: 'New',
        others: ['Used', 'Rebuilt', 'For repair'],
      },
      {
        name: 'goes-where',
        example: 'Front left',
        others: ['Front right', 'Rear', 'Both sides', 'Engine bay'],
      },
      {
        name: 'weight',
        example: { value: 3.4, unit: 'kg' },
        others: [
          { value: 0.8, unit: 'kg' },
          { value: 21, unit: 'kg' },
        ],
      },
      { name: 'approved-for-the-road', example: true, others: [false] },
      { name: 'special-tools-needed', example: false, others: [true] },
      {
        name: 'deposit-for-the-old-part',
        example: { amount: 45, currency: 'EUR' },
        others: [
          { amount: 0, currency: 'EUR' },
          { amount: 120, currency: 'EUR' },
        ],
      },
      { name: 'fitting-time', example: 50, others: [20, 180] },
      { name: 'taken-from-a-car-with', example: 61000, others: [118000] },
      {
        name: 'fits',
        example: [
          'Orrin Comet 2017 | Up to chassis number 402,000 only.',
          'Orrin Comet 2018 | All engines.',
          'Orrin Comet 2019 | All engines.',
          'Kestrel Van 2014 | With the larger brakes, 312 mm.',
        ],
      },
      {
        name: 'diagram',
        example: [
          'Brake disc | 38 | 48 | 288 mm, ventilated. This is what you get.',
          'Brake pads | 60 | 40 | Replace them together with the disc.',
          'Caliper bolts | 71 | 62 | 110 Nm. Use new ones each time.',
          'Wear sensor | 57 | 71 | Only on cars from 2018.',
        ],
      },
      {
        name: 'same-as',
        example: [
          'OR-4471-B | The number of the car maker.',
          'OR-4471-A | The older version. This one replaces it.',
          'QB 90 288 | The same disc from another maker.',
        ],
      },
    ],
    homes: [
      {
        name: 'kind',
        example: 'Flat',
        others: ['House', 'Terraced house', 'Farmhouse', 'Loft', 'Bungalow'],
      },
      { name: 'rooms', example: 4, others: [3, 6, 2] },
      { name: 'bedrooms', example: 3, others: [2, 4, 1] },
      { name: 'bathrooms', example: 2, others: [1] },
      { name: 'floor-area', example: 112, others: [78, 186, 54] },
      { name: 'plot-size', example: 420, others: [0, 960] },
      { name: 'floor', example: '2nd of 4', others: ['Ground floor', 'Attic'] },
      { name: 'built-in', example: 1968, others: [1908, 2014] },
      { name: 'renovated-in', example: 2019, others: [2005] },
      {
        name: 'condition',
        example: 'Move-in ready',
        others: ['Renovated', 'Needs renovation', 'New build'],
      },
      {
        name: 'heating',
        example: 'Heat pump',
        others: ['Gas', 'District heating', 'Oil', 'Wood'],
      },
      { name: 'energy-use-a-year', example: 78, others: [142, 210, 38] },
      {
        name: 'monthly-charges',
        example: { amount: 285, currency: 'EUR' },
        others: [
          { amount: 190, currency: 'EUR' },
          { amount: 420, currency: 'EUR' },
        ],
      },
      {
        name: 'free-from',
        example: '2026-06-01',
        others: ['2026-04-01', '2026-09-01'],
      },
      {
        name: 'outside',
        example: ['Terrace', 'Garden'],
        others: [['Balcony']],
      },
      {
        name: 'parking',
        example: 'Garage',
        others: ['Parking space', 'On the street'],
      },
      { name: 'lift', example: false, others: [true] },
      { name: 'cellar', example: true, others: [false] },
      {
        name: 'rooms-measured',
        example: [
          'Living room | 0 | 0 | 6.2 | 4.6 | Faces south, opens onto the terrace',
          'Kitchen | 6.2 | 0 | 3.4 | 3 | Fitted in 2019, stays',
          'Bathroom | 6.2 | 3 | 3.4 | 2.4 | Window, shower and bath',
          'Hall | 0 | 4.6 | 6.2 | 1.6 | Built-in wardrobe',
          'Bedroom | 0 | 6.2 | 4 | 3.8 | Quiet, to the garden',
          'Children’s room | 4 | 6.2 | 2.8 | 3.8 | Room for a bunk bed',
          'Study | 6.8 | 6.2 | 2.8 | 3.8 | Fibre connection',
        ],
      },
      {
        name: 'neighbourhood',
        example: [
          'Bakery on the corner | 0.1 | Open on Sundays',
          'Supermarket | 0.4 | Until 22:00',
          'Linden Park | 0.6 | Playground and a pond',
          'Doctor | 0.7 | Takes new patients',
          'Tram stop | 0.3 | Line 4, every eight minutes',
        ],
      },
      {
        name: 'commutes',
        example: [
          'Central station | 14 minutes by tram, 18 by bicycle.',
          'University | 22 minutes by tram, 15 by bicycle.',
          'Hospital | 9 minutes by car, 25 by bus.',
          'Airport | 38 minutes by train, one change.',
        ],
      },
      {
        name: 'open-house-times',
        example: [
          '2026-03-14 | 11:00; 11:30; 12:00',
          '2026-03-15 | 14:00; 14:30; 15:00',
          '2026-03-19 | 17:30; 18:00',
        ],
      },
      { name: 'usual-price-per-m', example: { amount: 3700, currency: 'EUR' } },
      {
        name: 'tour-stops',
        example: [
          'drawn:house:30:0 | You come in through the hall',
          'drawn:chair:30:0 | The living room, looking south',
          'drawn:plate:30:0 | The kitchen, with room for six',
          'drawn:plant:110:0 | Out onto the terrace',
        ],
      },
      {
        name: 'schools',
        example: [
          'Linden Primary School | 0.5 | Ages 6 to 10, after-school care until 17:00',
          'Little Harbour Nursery | 0.3 | Ages 1 to 6, waiting list of three months',
          'Mill Lane School | 1.4 | Ages 10 to 18, languages and music',
        ],
      },
      {
        name: 'building',
        example: [
          'Walls | Brick, 36 cm, insulated in 2011',
          'Roof | Clay tiles, new in 2008',
          'Windows | Double glazing, wooden frames, 2011',
          'Wiring | Renewed in 2019',
          'Water pipes | Copper, 1995',
          'Homes in the building | 8',
        ],
      },
    ],
    'home-rentals': [
      { name: 'kind', example: 'Flat', others: ['House', 'Room', 'Studio'] },
      { name: 'rooms', example: 3, others: [2, 4, 1] },
      { name: 'floor-area', example: 74, others: [52, 96, 28] },
      {
        name: 'rent-without-charges',
        example: { amount: 940, currency: 'EUR' },
        others: [
          { amount: 720, currency: 'EUR' },
          { amount: 1380, currency: 'EUR' },
        ],
      },
      {
        name: 'charges',
        example: { amount: 185, currency: 'EUR' },
        others: [
          { amount: 140, currency: 'EUR' },
          { amount: 240, currency: 'EUR' },
        ],
      },
      {
        name: 'deposit',
        example: { amount: 2820, currency: 'EUR' },
        others: [
          { amount: 2160, currency: 'EUR' },
          { amount: 4140, currency: 'EUR' },
        ],
      },
      {
        name: 'free-from',
        example: '2026-05-01',
        others: ['2026-04-01', '2026-06-15'],
      },
      { name: 'shortest-stay', example: 12, others: [6, 24] },
      { name: 'furnished', example: false, others: [true] },
      {
        name: 'pets',
        example: 'On request',
        others: ['Allowed', 'Not allowed'],
      },
      {
        name: 'smoking',
        example: 'Only outside',
        others: ['Allowed', 'Not allowed'],
      },
      {
        name: 'washing-machine',
        example: 'In the flat',
        others: ['In the cellar', 'None'],
      },
      {
        name: 'floor',
        example: '3rd, with lift',
        others: ['Ground floor', '5th, without lift'],
      },
      { name: 'proof-of-income-asked-for', example: true, others: [false] },
      {
        name: 'lived-in',
        example: ['2026-03-01 | 2026-03-31', '2026-04-06 | 2026-04-09'],
      },
      {
        name: 'papers-asked-for',
        example: [
          'Payslips of the last three months | Or a letter from who pays the rent',
          'Copy of your ID | Black out the number',
          'Letter from your last landlord | That the rent came on time',
          'Proof of liability insurance | Only once you move in',
        ],
      },
      {
        name: 'flatmates',
        example: [
          'Mira | Studies architecture | Cooking for everybody on Sundays',
          'Jonte | Works shifts at the harbour | Quiet mornings',
          'Pepper | Is a cat | The sunny window in the kitchen',
        ],
      },
      {
        name: 'house-rules',
        example: [
          'Quiet after 22:00',
          'Bicycles in the cellar',
          'Staircase cleaned in turns',
          'Barbecue only in the yard',
          'Bins out on Thursday',
        ],
      },
    ],
    'commercial-property': [
      {
        name: 'use',
        example: 'Office',
        others: ['Shop', 'Warehouse', 'Workshop', 'Restaurant', 'Mixed'],
      },
      { name: 'floor-area', example: 640, others: [180, 2400] },
      { name: 'split-into-units-from', example: 120, others: [60, 800] },
      {
        name: 'rent-for-a-square-metre',
        example: { amount: 14.5, currency: 'EUR' },
        others: [
          { amount: 28, currency: 'EUR' },
          { amount: 6.2, currency: 'EUR' },
        ],
      },
      {
        name: 'rent-a-year',
        example: { amount: 111000, currency: 'EUR' },
        others: [
          { amount: 60500, currency: 'EUR' },
          { amount: 178000, currency: 'EUR' },
        ],
      },
      { name: 'ceiling-height', example: 3.2, others: [2.8, 8.4] },
      { name: 'floor-load', example: 500, others: [350, 5000] },
      { name: 'loading-docks', example: 0, others: [1, 4] },
      { name: 'parking-spaces', example: 12, others: [3, 40] },
      { name: 'built-in', example: 1994, others: [2011, 1972] },
      { name: 'network', example: 'Fibre', others: ['Cable', 'None yet'] },
      { name: 'step-free', example: true, others: [false] },
      { name: 'lease-until', example: '2029-12-31', others: ['2027-06-30'] },
      {
        name: 'permitted-use',
        example: [
          'Offices',
          'Medical practice',
          'Shop up to 200 m²',
          'Quiet workshop',
          'Café without a kitchen',
        ],
      },
      {
        name: 'floor-split',
        example: [
          'Offices, 1st floor | 260',
          'Offices, 2nd floor | 190',
          'Shop, ground floor | 120',
          'Storage, cellar | 50',
          'Entrance and stairs | 20',
        ],
      },
      {
        name: 'tenants',
        example: [
          'Marrowby Architects | 260 | 48400 | 2029-12-31',
          'Dental practice | 190 | 41000 | 2031-03-31',
          'Tarnwick Bakery | 120 | 21600 | 2027-06-30',
        ],
      },
      {
        name: 'footfall',
        example: [
          '08:00 | 310',
          '10:00 | 420',
          '12:00 | 980',
          '14:00 | 640',
          '16:00 | 870',
          '18:00 | 1120',
          '20:00 | 260',
        ],
      },
    ],
    land: [
      {
        name: 'kind',
        example: 'Building plot',
        others: ['Field', 'Meadow', 'Forest', 'Vineyard', 'Orchard'],
      },
      { name: 'area', example: 860, others: [14200, 52000] },
      {
        name: 'may-be-built-on',
        example: 'Yes',
        others: ['After a change of plan', 'No'],
      },
      { name: 'built-up-share-allowed', example: 35, others: [0, 60] },
      { name: 'floors-allowed', example: 2, others: [0, 3] },
      { name: 'slope', example: 4, others: [1, 18] },
      {
        name: 'street-in-front',
        example: 'Finished',
        others: ['Gravel track', 'None'],
      },
      { name: 'frontage', example: 24, others: [110] },
      { name: 'soil-points', example: 62, others: [48, 71] },
      { name: 'leased-until', example: '2026-10-31', others: ['2028-10-31'] },
      { name: 'trees-protected', example: false, others: [true] },
      {
        name: 'around-the-plot',
        example: [
          'Village centre | 0.8 | Shop, school, bus',
          'Next water main | 0.05 | In the street',
          'Main road | 1.6 | Not to be heard',
          'Nature reserve | 0.4 | Nobody will build there',
        ],
      },
      {
        name: 'soil',
        example: [
          'Top layer | 40 cm loam | Good for a garden',
          'Below | Gravel and sand | Carries a house without piles',
          'Ground water | At 3.1 m | A cellar stays dry with a normal seal',
          'Radon | Low | Nothing to do',
          'Old waste | None found | Checked at four places in 2024',
        ],
      },
      {
        name: 'building-rights',
        example: [
          'How large | 35 % of the plot, so a house of about 150 m² on the ground.',
          'How high | Two full floors and a roof, up to 9.5 m.',
          'Which roof | Pitched between 25 and 45 degrees, red or grey.',
          'How close | Three metres to every neighbour, five to the street.',
          'What for | Living, and work that doesn’t disturb: a practice or an office.',
        ],
      },
      {
        name: 'utilities',
        example: [
          'Water | yes | In the street, 5 m to the plot',
          'Power | yes | Box at the corner',
          'Sewer | yes | At 2.4 m',
          'Gas | no | Not planned',
          'Fibre | no | Coming in autumn',
        ],
      },
      {
        name: 'boundaries',
        example: [
          'Building area | 4 | 6 | 16 | 14 | Here the house may stand',
          'Garden | 0 | 20 | 24 | 15.8 | Old apple trees along the fence',
          'Drive | 20 | 0 | 4 | 20 | The neighbour behind may use it, too',
          'Front garden | 0 | 0 | 20 | 6 | Has to stay green',
        ],
      },
    ],
    'holiday-homes': [
      {
        name: 'kind',
        example: 'House',
        others: ['Flat', 'Cabin', 'Houseboat', 'Farm', 'Treehouse'],
      },
      { name: 'guests', example: 6, others: [2, 4, 10] },
      { name: 'bedrooms', example: 3, others: [1, 2, 5] },
      { name: 'beds', example: 4, others: [1, 3, 8] },
      { name: 'bathrooms', example: 2, others: [1] },
      { name: 'shortest-stay', example: 3, others: [2, 7] },
      { name: 'arrival-from', example: '16:00', others: ['15:00'] },
      { name: 'departure-until', example: '10:00', others: ['11:00'] },
      {
        name: 'cleaning',
        example: { amount: 85, currency: 'EUR' },
        others: [
          { amount: 45, currency: 'EUR' },
          { amount: 140, currency: 'EUR' },
        ],
      },
      {
        name: 'dogs',
        example: 'Welcome',
        others: ['On request', 'Not allowed'],
      },
      {
        name: 'view',
        example: 'Sea',
        others: ['Mountains', 'Forest', 'Town', 'Garden'],
      },
      { name: 'to-the-water', example: 350, others: [40, 2800] },
      { name: 'host-answers-in', example: 3, others: [1, 12] },
      {
        name: 'booked-nights',
        example: [
          '2026-03-20 | 2026-03-27',
          '2026-04-03 | 2026-04-12',
          '2026-05-01 | 2026-05-04',
        ],
      },
      {
        name: 'amenities',
        example: [
          'Fast internet',
          'Fireplace, with wood',
          'Dishwasher',
          'Washing machine',
          'Terrace with barbecue',
          'Towels and bedding',
          'Cot and high chair',
          'Four bicycles',
        ],
      },
      {
        name: 'bedrooms-described',
        example: [
          'Upstairs, sea side | One double bed, 180 cm | Door to the balcony',
          'Upstairs, garden side | Two single beds | Can be pushed together',
          'Gallery | One sofa bed, 140 cm | Steep stairs, not for small children',
        ],
      },
      {
        name: 'cancellation',
        example: [
          'Up to 30 days before | Everything | Cancel here. The money is back within five days.',
          'Up to 14 days before | Half of it | The host keeps the other half.',
          'Later than that | The cleaning fee | Ask the host anyway: if somebody else comes, you get more.',
        ],
      },
      {
        name: 'local-tips',
        example: [
          'Smokehouse at the pier | 1.1 | Fish from the morning, closed on Mondays',
          'Swimming place without a name | 0.6 | Follow the path behind the red barn',
          'Market in the old town | 4.2 | Saturdays until noon, bring cash',
          'Lighthouse | 6.5 | Go up for the sunset',
        ],
      },
    ],
    fashion: [
      { name: 'size', example: 'S', others: ['XS', 'M', 'L', 'XL', 'XXL'] },
      {
        name: 'kind',
        example: 'Dress',
        others: ['Shirt', 'Trousers', 'Jacket', 'Coat', 'Knitwear', 'Skirt'],
      },
      { name: 'colour', example: 'Navy', others: ['Cream', 'Rust', 'Black'] },
      {
        name: 'made-of',
        example: [
          { name: 'Wool', share: 80 },
          { name: 'Polyamide', share: 20 },
        ],
        others: [
          [{ name: 'Cotton', share: 100 }],
          [
            { name: 'Linen', share: 55 },
            { name: 'Viscose', share: 45 },
          ],
        ],
      },
      {
        name: 'cut',
        example: 'Regular',
        others: ['Slim', 'Loose', 'Oversized'],
      },
      {
        name: 'pattern',
        example: 'Plain',
        others: ['Striped', 'Checked', 'Floral'],
      },
      { name: 'length', example: 68, others: [104, 92] },
      {
        name: 'season',
        example: ['Autumn', 'Winter'],
        others: [['Spring', 'Summer']],
      },
      {
        name: 'condition',
        example: 'New with label',
        others: ['Like new', 'Good', 'Worn'],
      },
      { name: 'washed-at', example: 30, others: [40, 0] },
      { name: 'lining', example: true, others: [false] },
      { name: 'pockets', example: 2, others: [0, 4] },
      {
        name: 'care',
        example: [
          'Fabric | 80 % wool and 20 % polyamide. Warm, a little rough, doesn’t crease.',
          'Washing | By hand or at 30 °C in the wool programme, inside out.',
          'Drying | Flat on a towel. On a hanger the shoulders get long.',
          'Repairs | The elbows can take a patch. Matching thread is in the pocket.',
        ],
      },
      {
        name: 'colours-offered',
        example: [
          'Navy | Dark, goes with everything',
          'Cream | Warm white, a little see-through',
          'Rust | Between orange and brown',
          'Moss | Dull green, like a forest in autumn',
        ],
      },
      {
        name: 'laid-flat',
        example: ['This one | 54 | 68', 'One size more | 57 | 70'],
      },
      {
        name: 'model',
        example: [
          'Height | 178 cm',
          'Wears | Size S',
          'Chest | 85 cm',
          'Waist | 66 cm',
          'Hips | 92 cm',
          'Says | “I would take it one larger with a jumper.”',
        ],
      },
    ],
    shoes: [
      { name: 'size', example: '42', others: ['38', '40', '44', '45'] },
      {
        name: 'fits-like',
        example: 'True to size',
        others: ['Smaller', 'Larger'],
      },
      { name: 'width', example: 'Normal', others: ['Narrow', 'Wide'] },
      {
        name: 'kind',
        example: 'Trainers',
        others: ['Boots', 'Sandals', 'Loafers', 'Heels', 'Running shoes'],
      },
      { name: 'colour', example: 'Brown', others: ['White', 'Black'] },
      {
        name: 'upper',
        example: 'Leather',
        others: ['Suede', 'Textile', 'Rubber'],
      },
      { name: 'sole', example: 'Rubber', others: ['Leather', 'Foam'] },
      { name: 'heel-height', example: 25, others: [0, 85] },
      { name: 'waterproof', example: false, others: [true] },
      { name: 'can-be-resoled', example: true, others: [false] },
      {
        name: 'condition',
        example: 'Good',
        others: ['New', 'Like new', 'Worn', 'Worn through'],
      },
      { name: 'original-box', example: true, others: [false] },
      { name: 'inside-length', example: 271, others: [246, 284] },
      {
        name: 'sole-points',
        example: [
          'Heel | 24 | 74 | 6 mm of rubber left, worn a little on the outside.',
          'Arch | 48 | 66 | Steel shank inside, stays stiff.',
          'Ball | 72 | 72 | Deep grooves, good on wet stone.',
        ],
      },
    ],
    watches: [
      { name: 'reference', example: '4471.20', others: ['116-B', '8820-03'] },
      { name: 'made-in', example: 1987, others: [2011, 1968, 2021] },
      {
        name: 'movement',
        example: 'Automatic',
        others: ['Manual', 'Quartz', 'Solar'],
      },
      { name: 'diameter', example: 39, others: [36, 42] },
      { name: 'thickness', example: 11.6, others: [9.2, 14.1] },
      { name: 'lug-to-lug', example: 47, others: [43, 50] },
      {
        name: 'case',
        example: 'Steel',
        others: ['Gold', 'Titanium', 'Steel and gold', 'Ceramic'],
      },
      { name: 'glass', example: 'Sapphire', others: ['Acrylic', 'Mineral'] },
      { name: 'water-resistant-to', example: 100, others: [30, 300] },
      {
        name: 'strap',
        example: 'Steel bracelet',
        others: ['Leather', 'Rubber', 'Textile'],
      },
      { name: 'original-box', example: true, others: [false] },
      { name: 'original-papers', example: true, others: [false] },
      { name: 'last-service', example: '2023-04-18', others: ['2019-11-02'] },
      { name: 'years-since-the-last-service', example: 3, others: [1, 6] },
      { name: 'polished', example: false, others: [true] },
      {
        name: 'watch-checks',
        example: [
          'Serial number | yes | Fits the reference and the year',
          'Movement | yes | The right calibre, signed by the maker',
          'Dial and hands | yes | Original, never painted over',
          'Crown | no | Replaced in a service, not by the maker',
          'Case back | yes | Engraving as deep as it should be',
        ],
      },
      {
        name: 'full-set',
        example: [
          'Outer box | yes | A little faded',
          'Inner box | yes | With the cushion',
          'Warranty card | yes | Dated 1987, stamped by the shop',
          'Manual | no | Lost before the last owner',
          'Spare links | yes | Two of them',
        ],
      },
      {
        name: 'case-size',
        example: ['The case | 3.9 | 4.7', 'With the crown | 4.3 | 4.7'],
      },
      {
        name: 'references',
        example: [
          '4471.20 | Steel, black dial, made from 1984 to 1991.',
          '4471.30 | The same with a white dial. Rarer.',
          '4473.20 | With a date, from 1989 on.',
        ],
      },
    ],
    jewellery: [
      {
        name: 'kind',
        example: 'Ring',
        others: ['Necklace', 'Bracelet', 'Earrings', 'Brooch'],
      },
      {
        name: 'metal',
        example: 'Yellow gold',
        others: ['White gold', 'Rose gold', 'Platinum', 'Silver'],
      },
      {
        name: 'fineness',
        example: '750',
        others: ['585', '375', '925', '950'],
      },
      { name: 'ring-size', example: 54, others: [50, 58] },
      {
        name: 'weight',
        example: { value: 4.2, unit: 'g' },
        others: [
          { value: 2.8, unit: 'g' },
          { value: 11.5, unit: 'g' },
        ],
      },
      {
        name: 'main-stone',
        example: 'Diamond',
        others: ['Sapphire', 'Emerald', 'Ruby', 'Pearl', 'None'],
      },
      { name: 'carat', example: 0.72, others: [0.31, 1.4] },
      { name: 'clarity', example: 'VS1', others: ['VVS2', 'SI1', 'IF'] },
      {
        name: 'colour-of-the-stone',
        example: 'G, nearly colourless',
        others: ['Deep blue', 'Light pink'],
      },
      {
        name: 'setting',
        example: 'Prongs',
        others: ['Bezel', 'Pavé', 'Channel'],
      },
      { name: 'hallmark', example: '750 and a lion’s head', others: ['925'] },
      { name: 'can-be-resized', example: true, others: [false] },
      { name: 'made-around', example: 1935, others: [2019, 1978] },
      {
        name: 'stone-certificates',
        example: [
          '0.72 carat brilliant | Colour G, clarity VS1, excellent cut. Not treated. | Lumenary Gem Lab | 2024-05-14',
          'Natural origin | Grown in the earth, not in a laboratory. | Lumenary Gem Lab | 2024-05-14',
        ],
      },
    ],
    'luxury-bags': [
      {
        name: 'model',
        example: 'Harbour tote',
        others: ['Meridian flap bag', 'Sable bucket'],
      },
      { name: 'size', example: 'Small', others: ['Mini', 'Medium', 'Large'] },
      {
        name: 'leather',
        example: 'Calfskin',
        others: ['Lambskin', 'Canvas', 'Goatskin', 'Exotic'],
      },
      { name: 'colour', example: 'Black', others: ['Tan', 'Burgundy'] },
      {
        name: 'hardware',
        example: 'Gold',
        others: ['Silver', 'Palladium', 'Ruthenium'],
      },
      { name: 'made-around', example: 2016, others: [2009, 2021] },
      { name: 'date-code', example: 'FL 3126', others: ['SD 0149'] },
      {
        name: 'condition',
        example: 'Very good',
        others: ['New', 'Good', 'Visible wear'],
      },
      { name: 'width', example: 28, others: [19, 36] },
      { name: 'receipt', example: true, others: [false] },
      { name: 'dust-bag', example: true, others: [false] },
      { name: 'serviced-by-the-maker', example: false, others: [true] },
      {
        name: 'bag-checks',
        example: [
          'Stitching | yes | Nine stitches to the inch, slanted',
          'Date code | yes | Fits the factory and the year',
          'Zip | yes | Runs softly, signed on the back',
          'Stamp | yes | Thin letters, pressed and not printed',
          'Lining | no | Replaced by a workshop in 2020',
        ],
      },
      {
        name: 'wear',
        example: [
          'Corner | 22 | 78 | The colour is rubbed off, 4 mm.',
          'Handle | 50 | 16 | A little darker where the hand holds it.',
          'Clasp | 52 | 48 | Fine scratches, only in the light.',
        ],
      },
      {
        name: 'inside',
        example: ['Main compartment | 26 | 17', 'Inner pocket | 15 | 11'],
      },
      {
        name: 'date-codes',
        example: [
          'FL 3126 | Made in week 32 of 2016.',
          'SD 0149 | Made in week 4 of 2019.',
        ],
      },
    ],
    beauty: [
      {
        name: 'for',
        example: 'Dry skin',
        others: ['Oily skin', 'Normal skin', 'Sensitive skin', 'All skin'],
      },
      {
        name: 'contents',
        example: { value: 50, unit: 'ml' },
        others: [
          { value: 30, unit: 'ml' },
          { value: 200, unit: 'ml' },
        ],
      },
      {
        name: 'shade',
        example: '24, warm sand',
        others: ['12, porcelain', '41, chestnut'],
      },
      { name: 'scent', example: 'Without', others: ['Light', 'Strong'] },
      { name: 'opened', example: false, others: [true] },
      { name: 'best-before', example: '2027-09-30', others: ['2026-12-31'] },
      { name: 'good-after-opening-for', example: 12, others: [6, 24] },
      { name: 'vegan', example: true, others: [false] },
      { name: 'tested-on-animals', example: false, others: [false] },
      { name: 'sun-protection-factor', example: 30, others: [0, 50] },
      { name: 'can-be-refilled', example: true, others: [false] },
      {
        name: 'packaging',
        example: 'Glass',
        others: ['Plastic', 'Aluminium', 'Paper'],
      },
      {
        name: 'ingredients',
        example: [
          'Water',
          'Glycerin',
          'Squalane from olives',
          'Niacinamide 5 %',
          'Panthenol',
          'Hyaluronic acid',
          'Vitamin E',
        ],
      },
      {
        name: 'routine',
        example: [
          'Morning and evening | Clean your face | With lukewarm water. Pat it dry.',
          'One minute later | Two drops of this | Press it in, don’t rub.',
          'Once it is dry | Your usual cream | A little is enough.',
          'Mornings only | Sun protection | Always last, also in winter.',
        ],
      },
      {
        name: 'results',
        example: [
          'drawn:person:15:0 | Before, on a Monday morning',
          'drawn:person:35:0 | After four weeks, in the same light',
          'drawn:bottle:320:0 | What was left in the bottle by then',
        ],
      },
    ],
    electronics: [
      {
        name: 'maker-s-number',
        example: 'LX-420',
        others: ['KV-88', 'TS-1100'],
      },
      {
        name: 'condition',
        example: 'Like new',
        others: ['New', 'Good', 'For repair'],
      },
      {
        name: 'bought-on',
        example: '2024-11-29',
        others: ['2022-03-04', '2025-08-16'],
      },
      { name: 'warranty-until', example: '2026-11-29', others: ['2027-08-16'] },
      { name: 'power-use', example: 65, others: [12, 1400] },
      {
        name: 'plug',
        example: 'Type F',
        others: ['Type G', 'Type C', 'USB-C'],
      },
      { name: 'repair-score', example: 7.4, others: [4.1, 9] },
      {
        name: 'energy-class',
        example: 'A',
        others: ['B', 'C', 'D', 'E', 'F', 'G'],
      },
      { name: 'bill-is-there', example: true, others: [false] },
      { name: 'reset-and-signed-out', example: true, others: [false] },
      {
        name: 'weight',
        example: { value: 1.8, unit: 'kg' },
        others: [
          { value: 0.4, unit: 'kg' },
          { value: 9.6, unit: 'kg' },
        ],
      },
      {
        name: 'works-with',
        example: [
          'Television with HDMI | Directly, with the cable in the box.',
          'Older television with SCART | Only with an adapter.',
          'Phone | Over Bluetooth 5.2.',
          'Smart home hub | Shows up on its own once both are in the same network.',
        ],
      },
      {
        name: 'in-the-box',
        example: [
          'The device | yes | With a protective film',
          'Power adapter | yes | 65 W, original',
          'HDMI cable | yes | 1.5 m',
          'Remote control | yes | Batteries are inside',
          'Wall mount | no | Fits 200 × 200 mm',
        ],
      },
      {
        name: 'setup',
        example: [
          'Charge it | An hour is enough for the start.',
          'Connect it | Put the cable into the port marked “In”.',
          'Pick your network | Have the password ready.',
          'Let it update | Ten minutes. Don’t unplug it.',
        ],
      },
    ],
    phones: [
      {
        name: 'storage',
        example: '128 GB',
        others: ['64 GB', '256 GB', '512 GB'],
      },
      { name: 'memory', example: 8, others: [6, 12] },
      { name: 'colour', example: 'Graphite', others: ['Mint', 'White'] },
      {
        name: 'condition',
        example: 'Very good',
        others: ['Like new', 'Good', 'Cracked'],
      },
      { name: 'battery-capacity-left', example: 88, others: [97, 79] },
      { name: 'network', example: '5G', others: ['4G'] },
      { name: 'locked-to-a-network', example: false, others: [true] },
      {
        name: 'sim',
        example: 'One SIM and eSIM',
        others: ['Two SIMs', 'eSIM only'],
      },
      { name: 'screen-size', example: 6.1, others: [6.7, 5.4] },
      { name: 'updates-until', example: 2029, others: [2027, 2031] },
      { name: 'screen-replaced', example: false, others: [true] },
      { name: 'signed-out-of-every-account', example: true, others: [false] },
      { name: 'device-number', example: '35-209900-176148-1' },
      {
        name: 'networks',
        example: [
          'Beacon Mobile | 5G and calls over the internet.',
          'Tidewater Telecom | 5G and calls over the internet.',
          'Juniper Talk | 4G only.',
        ],
      },
      {
        name: 'storage-offered',
        example: [
          '64 GB | Enough if photos go to the cloud',
          '128 GB | About 20,000 photos beside your apps',
          '256 GB | For videos and games',
          '512 GB | For who films in 4K',
        ],
      },
      {
        name: 'device-numbers',
        example: [
          '352099001761481 | Not stolen, not locked, paid off.',
          '352099001761499 | The second number of the same phone.',
        ],
      },
      {
        name: 'phone-pictures',
        example: [
          'drawn:landscape:200:0 | The harbour at noon, not edited',
          'drawn:paw:30:0 | A dog that didn’t sit still, at night mode',
          'drawn:plate:15:0 | Lunch, from 10 cm away',
        ],
      },
    ],
    computers: [
      {
        name: 'kind',
        example: 'Laptop',
        others: ['Desktop', 'Mini', 'All-in-one', 'Workstation'],
      },
      {
        name: 'processor',
        example: 'Halvard 7, 8 cores',
        others: ['Orrin M2, 10 cores', 'Halvard 5, 6 cores'],
      },
      { name: 'memory', example: 16, others: [8, 32, 64] },
      { name: 'storage', example: 512, others: [256, 2000] },
      {
        name: 'graphics',
        example: 'Quill RTX 60, 8 GB',
        others: ['Built into the processor', 'Quill RTX 80, 16 GB'],
      },
      { name: 'screen-size', example: 14, others: [16, 27] },
      {
        name: 'resolution',
        example: '2560 × 1600',
        others: ['1920 × 1080', '3840 × 2160'],
      },
      { name: 'battery-lasts', example: 11, others: [6, 18] },
      {
        name: 'system',
        example: 'Included',
        others: ['Free one installed', 'None'],
      },
      {
        name: 'keyboard',
        example: 'English',
        others: ['German', 'Spanish', 'French'],
      },
      {
        name: 'weight',
        example: { value: 1.4, unit: 'kg' },
        others: [
          { value: 2.3, unit: 'kg' },
          { value: 9.8, unit: 'kg' },
        ],
      },
      { name: 'memory-can-be-added', example: true, others: [false] },
      { name: 'battery-cycles', example: 214, others: [38, 690] },
      {
        name: 'benchmarks',
        example: [
          'This one | 14200',
          'The model before it | 9800',
          'A usual office laptop | 6100',
          'The fastest we tested | 27400',
        ],
      },
      {
        name: 'ports',
        example: [
          'Two USB-C | 14 | 62 | 40 Gbit/s. Both charge, both take a screen.',
          'USB-A | 26 | 64 | For your old mouse and sticks.',
          'HDMI 2.1 | 78 | 63 | A 4K screen at 120 Hz.',
          'Headphones | 88 | 65 | With a microphone.',
        ],
      },
      {
        name: 'game-speed',
        example: [
          'Lantern Keep | 144',
          'Sable Rally | 118',
          'Nomad Skies | 76',
          'Ridge Wars | 61',
        ],
      },
    ],
    audio: [
      {
        name: 'kind',
        example: 'Headphones',
        others: [
          'Speakers',
          'Amplifier',
          'Turntable',
          'Microphone',
          'Soundbar',
        ],
      },
      { name: 'power', example: 80, others: [25, 250] },
      { name: 'impedance', example: 8, others: [32, 4] },
      {
        name: 'frequencies',
        example: '45 Hz to 28 kHz',
        others: ['20 Hz to 20 kHz'],
      },
      { name: 'sensitivity', example: 87, others: [92, 102] },
      { name: 'wireless', example: true, others: [false] },
      { name: 'battery-lasts', example: 30, others: [0, 12] },
      { name: 'noise-cancelling', example: true, others: [false] },
      {
        name: 'connections',
        example: ['Cinch', 'Bluetooth', 'Optical'],
        others: [['USB-C', 'Bluetooth']],
      },
      {
        name: 'good-for-rooms-of',
        example: '15 to 30 m²',
        others: ['Up to 12 m²'],
      },
      { name: 'colour', example: 'Walnut', others: ['Black', 'White'] },
      {
        name: 'listening-samples',
        example: [
          'A voice with a guitar | /demo/sample.wav | 0:42',
          'A double bass, played softly | /demo/sample.wav | 0:35',
          'A full orchestra | /demo/sample.wav | 1:10',
        ],
      },
      {
        name: 'frequency-response',
        example: [
          '50 Hz | 81',
          '100 Hz | 86',
          '500 Hz | 88',
          '1 kHz | 87',
          '5 kHz | 88',
          '10 kHz | 90',
          '20 kHz | 83',
        ],
      },
      {
        name: 'rooms-it-suits',
        example: [
          'Living room, 20 to 30 m² | 95 | Fills it without booming',
          'Study, 12 m² | 70 | Fine, if it stands 20 cm from the wall',
          'Open kitchen, 50 m² | 40 | Gets thin at a party',
        ],
      },
      {
        name: 'connecting',
        example: [
          'Turn everything off | Plugging in under power can crack a speaker.',
          'Speakers first | Red to red, black to black, on both sides.',
          'Then the player | Into “Line in”. A turntable goes into “Phono”.',
          'Turn it down | Volume to zero, then switch it on.',
        ],
      },
    ],
    cameras: [
      {
        name: 'kind',
        example: 'Mirrorless',
        others: ['Reflex', 'Compact', 'Film', 'Lens'],
      },
      {
        name: 'mount',
        example: 'K-mount',
        others: ['E-type', 'Z-type', 'M39', 'Fixed lens'],
      },
      {
        name: 'sensor',
        example: 'Full frame',
        others: ['APS-C', 'Micro four thirds', 'One inch', '35 mm film'],
      },
      { name: 'resolution', example: 24, others: [45, 16] },
      { name: 'pictures-taken', example: 18400, others: [2100, 96000] },
      { name: 'built-for', example: 200000, others: [100000] },
      {
        name: 'video',
        example: '4K at 60 pictures a second',
        others: ['Full HD'],
      },
      { name: 'stabilised', example: true, others: [false] },
      { name: 'weather-sealed', example: true, others: [false] },
      {
        name: 'weight',
        example: { value: 650, unit: 'g' },
        others: [
          { value: 380, unit: 'g' },
          { value: 1.2, unit: 'kg' },
        ],
      },
      { name: 'batteries', example: 2, others: [1, 3] },
      {
        name: 'fungus-or-dust',
        example: 'None',
        others: ['A little dust', 'Fungus'],
      },
      {
        name: 'lenses',
        example: [
          'Kestrel 50 mm K-mount | Directly, with autofocus.',
          'Kestrel 24-70 mm K-mount | Directly, with autofocus.',
          'Older M42 screw lenses | With a ring. You focus by hand.',
        ],
      },
      {
        name: 'sample-photos',
        example: [
          'drawn:landscape:215:0 | Hollowdale at six in the morning, f/8, 1/60 s',
          'drawn:person:20:0 | Portrait at the window, f/1.8, 1/250 s',
          'drawn:ring:45:0 | A ring from close up, f/11, on a tripod',
        ],
      },
      {
        name: 'sensor-size',
        example: ['This one | 3.6 | 2.4', 'APS-C | 2.35 | 1.56'],
      },
    ],
    games: [
      {
        name: 'plays-on',
        example: 'Computer',
        others: ['Console', 'Handheld', 'Phone', 'Board'],
      },
      {
        name: 'kind',
        example: 'Adventure',
        others: ['Racing', 'Strategy', 'Puzzle', 'Sport', 'Role play'],
      },
      { name: 'from-age', example: 12, others: [6, 16, 18] },
      { name: 'players', example: '1 to 4', others: ['1', '2 to 6'] },
      { name: 'hours-for-the-story', example: 24, others: [8, 70] },
      {
        name: 'comes-as',
        example: 'Disc',
        others: ['Cartridge', 'Download code', 'Box'],
      },
      {
        name: 'edition',
        example: 'Standard',
        others: ['Deluxe', 'Collector’s'],
      },
      { name: 'languages', example: ['en', 'de', 'es'], others: [['en']] },
      { name: 'out-since', example: '2025-03-14', others: ['2021-11-05'] },
      { name: 'played-before', example: true, others: [false] },
      { name: 'needs-the-internet', example: false, others: [true] },
      {
        name: 'system-needs',
        example: [
          'Processor with 6 cores | From about 2019 on',
          '16 GB of memory | With 8 GB it stutters in towns',
          'Graphics card with 6 GB | For 60 pictures a second at 1080p',
          '80 GB free on a fast drive | Loading takes three times as long on a hard disk',
        ],
      },
      {
        name: 'age-ratings',
        example: [
          'From 12 years | Some fighting with swords, no blood, a scary cave',
          'Chat can be switched off | Parents find it under “Family”',
          'Things to buy inside | Only clothes. Nothing that makes you stronger',
        ],
      },
      {
        name: 'trailers',
        example: [
          'Official trailer | /demo/tour.mp4 | 2:04',
          'How it was made | /demo/tour.mp4 | 6:30',
        ],
      },
      {
        name: 'gameplay',
        example: [
          'The first ten minutes | /demo/tour.mp4 | 10:12',
          'Fighting the lighthouse keeper | /demo/tour.mp4 | 3:41',
          'Building a village | /demo/tour.mp4 | 5:20',
        ],
      },
      {
        name: 'play-times',
        example: [
          'Only the story | 24 hours',
          'With side tasks | 41 hours',
          'Everything there is | 76 hours',
          'One evening | About two chapters',
        ],
      },
    ],
    software: [
      {
        name: 'runs-on',
        example: ['Windows', 'Mac', 'Web'],
        others: [['Web', 'Phone']],
      },
      {
        name: 'licence',
        example: 'A year',
        others: ['A month', 'Forever', 'Open source'],
      },
      { name: 'seats-included', example: 5, others: [1, 25] },
      { name: 'version', example: '8.2', others: ['2026.1', '3.14'] },
      { name: 'languages', example: ['en', 'de', 'fr'], others: [['en']] },
      {
        name: 'data-is-kept-in',
        example: 'The EU',
        others: ['Your own servers', 'The US'],
      },
      { name: 'try-it-for', example: 30, others: [14, 0] },
      {
        name: 'support',
        example: 'E-mail',
        others: ['Phone', 'Day and night', 'Forum'],
      },
      { name: 'works-without-internet', example: true, others: [false] },
      {
        name: 'exports-as',
        example: ['CSV', 'PDF', 'JSON'],
        others: [['PDF']],
      },
      {
        name: 'releases',
        example: [
          '2026-02-17 | 8.2 | Dark mode, and tables twice as fast',
          '2025-11-04 | 8.1 | Comments in the margin',
          '2025-08-20 | 8.0 | New file format. Old files still open',
          '2025-04-02 | 7.9 | Only repairs',
        ],
      },
      {
        name: 'integrations',
        example: [
          'Calendars',
          'E-mail',
          'Spreadsheets',
          'Bookkeeping',
          'Single sign-on',
          'Webhooks',
          'Cloud storage',
        ],
      },
    ],
    books: [
      {
        name: 'author',
        example: 'Ines Marlowe',
        others: ['Tobias Fenn', 'Ada Quill'],
      },
      { name: 'published-in', example: 2021, others: [1964, 2008] },
      {
        name: 'publisher',
        example: 'Lantern Press',
        others: ['Harbour Books'],
      },
      { name: 'language', example: ['en'], others: [['de'], ['es']] },
      { name: 'pages', example: 412, others: [168, 96] },
      {
        name: 'binding',
        example: 'Hardback',
        others: ['Paperback', 'Leather', 'E-book', 'Audiobook'],
      },
      {
        name: 'edition',
        example: 'First',
        others: ['7th, revised', 'Signed first'],
      },
      {
        name: 'isbn',
        example: '978-0-00-000000-2',
        others: ['978-0-00-000001-9'],
      },
      { name: 'series', example: 'The Tide Books, part 2', others: ['None'] },
      { name: 'for-readers-from', example: 14, others: [6, 16] },
      {
        name: 'condition',
        example: 'Like new',
        others: ['New', 'Read once', 'Well read', 'Missing pages'],
      },
      {
        name: 'notes-inside',
        example: 'None',
        others: ['Pencil', 'Ink', 'Signed by the author'],
      },
      {
        name: 'weight',
        example: { value: 540, unit: 'g' },
        others: [
          { value: 210, unit: 'g' },
          { value: 1.9, unit: 'kg' },
        ],
      },
      {
        name: 'pages-shown',
        example: [
          'drawn:book:30:0 | The title page, with a stamp from 1974',
          'drawn:book:30:1 | The first page of chapter one',
          'drawn:landscape:40:0 | A map printed on both inner covers',
        ],
      },
      {
        name: 'editions',
        example: [
          'Paperback | 412 pages, fits a coat pocket',
          'Hardback | Thread-sewn, stays open on the table',
          'E-book | On your devices in a minute',
          'Audiobook | 11 hours, read by the author',
        ],
      },
      {
        name: 'about-the-author',
        example: [
          'Ines Marlowe | Four novels about the sea | Grew up in a lighthouse, worked as a ship’s cook, and has written every morning since. Lives in Port Alder with two dogs.',
        ],
      },
      {
        name: 'series-parts',
        example: [
          '2018 | Low Water | A drowned village comes back for one night.',
          '2021 | Slack Tide | This one. The night the lighthouse stayed dark.',
          '2024 | High Water | Twenty years later, everybody returns.',
        ],
      },
    ],
    records: [
      {
        name: 'artist',
        example: 'The Copper Row',
        others: ['Mira Solstice', 'Quartet Nine'],
      },
      { name: 'pressed-in', example: 1973, others: [2019, 1991] },
      {
        name: 'format',
        example: 'LP',
        others: ['Double LP', 'Single', 'EP', 'CD', 'Cassette'],
      },
      { name: 'speed', example: '33', others: ['45', '78'] },
      { name: 'label', example: 'Harbour Sound', others: ['Juniper Records'] },
      { name: 'catalogue-number', example: 'HS 2041', others: ['JR-118'] },
      {
        name: 'vinyl',
        example: 'Near mint',
        others: ['Mint', 'Very good', 'Good', 'Poor'],
      },
      {
        name: 'sleeve',
        example: 'Very good',
        others: ['Mint', 'Near mint', 'Good', 'Poor'],
      },
      { name: 'colour', example: 'Black', others: ['Clear blue'] },
      { name: 'weight', example: 180, others: [140] },
      {
        name: 'kind-of-music',
        example: 'Jazz',
        others: ['Rock', 'Soul', 'Folk', 'Classical', 'Electronic'],
      },
      { name: 'inner-sleeve', example: true, others: [false] },
      {
        name: 'tracks',
        example: [
          'Ferry at Six | A1 | 4:12',
          'Lantern Way | A2 | 3:48',
          'A Room Above the Bakery | A3 | 6:05',
          'Salt | B1 | 5:21',
          'The Last Tram | B2 | 9:40',
        ],
      },
      {
        name: 'pressing',
        example: [
          'Pressing | First, 1973',
          'Pressed at | Westbrook plant',
          'In the run-out groove | HS-2041-A1, scratched by hand',
          'Mixed in | Stereo',
          'Barcode | None, so from before 1980',
        ],
      },
      {
        name: 'needle-drops',
        example: [
          'Ferry at Six, the start | /demo/sample.wav | 0:30',
          'The Last Tram, the end | /demo/sample.wav | 0:30',
        ],
      },
      {
        name: 'discography',
        example: [
          'Copper Row | 1971 | The first one, recorded in two nights',
          'Ferry at Six | 1973 | This one',
          'Live at the Mole | 1975 | With a guest on trumpet',
          'Slow Harbour | 1982 | After a long break',
        ],
      },
    ],
    courses: [
      {
        name: 'subject',
        example: 'Bookkeeping',
        others: ['Watercolours', 'Spanish for beginners'],
      },
      {
        name: 'level',
        example: 'Beginner',
        others: ['Some practice', 'Advanced'],
      },
      { name: 'hours', example: 24, others: [6, 80] },
      { name: 'lessons', example: 32, others: [8, 60] },
      {
        name: 'where',
        example: 'Online at any time',
        others: ['Online at fixed times', 'In a classroom'],
      },
      { name: 'language', example: ['en'], others: [['de'], ['es']] },
      { name: 'certificate', example: true, others: [false] },
      { name: 'access-for', example: 12, others: [3, 24] },
      { name: 'next-start', example: '2026-04-13', others: ['2026-05-04'] },
      { name: 'people-in-a-group', example: 12, others: [1, 200] },
      { name: 'homework', example: 'A little', others: ['None', 'Every week'] },
      {
        name: 'chapters',
        example: [
          '1. Where the money goes | Receipts, accounts, and why both sides are always equal. 6 lessons.',
          '2. Your first month | We book everything a small bakery buys and sells. 9 lessons.',
          '3. Taxes without fear | Forms, dates, and what you can leave to somebody else. 8 lessons.',
          '4. Reading the numbers | Is the shop doing well? You will know in five minutes. 9 lessons.',
        ],
      },
      {
        name: 'teacher',
        example: [
          'Noor Halloran | Bookkeeper, teaching since 2012 | Has kept the books of 40 small shops, and explains with biscuits instead of formulas. Answers every question within a day.',
        ],
      },
      {
        name: 'free-lessons',
        example: [
          'Lesson 1: a shoebox of receipts | /demo/tour.mp4 | 7:20',
          'Lesson 7: the bakery buys an oven | /demo/tour.mp4 | 11:05',
        ],
      },
      {
        name: 'course-certificates',
        example: [
          'Bookkeeping, basic level | Counts as 24 hours of further training | Harbour Academy',
          'Exam on request | Two hours, with a grade | Harbour Academy',
        ],
      },
      {
        name: 'group-starts',
        example: [
          '2026-04-13 | 18:00; 20:00',
          '2026-04-15 | 09:30',
          '2026-05-04 | 18:00',
        ],
      },
      {
        name: 'skills-gained',
        example: [
          'Keep the books of a small shop',
          'File a tax return',
          'Read a balance sheet',
          'Plan the money for a year',
          'Talk to an accountant',
        ],
      },
    ],
    furniture: [
      {
        name: 'kind',
        example: 'Table',
        others: ['Chair', 'Sofa', 'Shelf', 'Bed', 'Cupboard', 'Desk'],
      },
      { name: 'width', example: 180, others: [45, 220] },
      { name: 'depth', example: 90, others: [52, 95] },
      { name: 'height', example: 75, others: [82, 210] },
      {
        name: 'material',
        example: 'Oak',
        others: ['Walnut', 'Beech', 'Steel', 'Fabric', 'Leather', 'Chipboard'],
      },
      {
        name: 'surface',
        example: 'Oiled',
        others: ['Lacquered', 'Raw', 'Painted'],
      },
      { name: 'colour', example: 'Natural', others: ['White', 'Dark green'] },
      {
        name: 'style',
        example: 'Scandinavian',
        others: ['Industrial', 'Country', 'Classic', 'Mid-century'],
      },
      { name: 'carries', example: 120, others: [150, 40] },
      {
        name: 'weight',
        example: { value: 46, unit: 'kg' },
        others: [
          { value: 6, unit: 'kg' },
          { value: 78, unit: 'kg' },
        ],
      },
      { name: 'comes', example: 'In parts', others: ['Assembled', 'Folded'] },
      {
        name: 'condition',
        example: 'Like new',
        others: ['New', 'Marks from use', 'To be restored'],
      },
      { name: 'smoke-free-home', example: true, others: [false] },
      { name: 'extends-to', example: 260, others: [0] },
      {
        name: 'measured',
        example: ['As it stands | 180 | 75', 'Pulled out | 260 | 75'],
      },
      {
        name: 'measure-points',
        example: [
          'Top | 48 | 34 | 180 × 90 cm, 2.8 cm thick.',
          'Below the frame | 50 | 56 | 63 cm of room for knees.',
          'Between the legs | 50 | 78 | 154 cm, so three chairs fit.',
        ],
      },
      {
        name: 'assembly',
        example: [
          'Make room | Two metres around it, and a blanket on the floor.',
          'Legs first | Eight screws with the key from the bag. Hand-tight only.',
          'Turn it over | Two people. Don’t lift it by the top.',
          'Tighten everything | And once more after four weeks: wood moves.',
        ],
      },
      {
        name: 'gets-through',
        example: [
          'Door of 80 cm | On its side, without the legs.',
          'Door of 70 cm | Only the top on its own.',
          'Spiral stairs | Yes, but plan half an hour.',
          'Lift for four people | The legs yes. The top goes by the stairs.',
        ],
      },
    ],
    appliances: [
      {
        name: 'kind',
        example: 'Washing machine',
        others: ['Fridge', 'Dishwasher', 'Oven', 'Dryer', 'Hob'],
      },
      {
        name: 'energy-class',
        example: 'A',
        others: ['B', 'C', 'D', 'E', 'F', 'G'],
      },
      { name: 'power-use-a-year', example: 152, others: [98, 310] },
      { name: 'water-for-each-run', example: 44, others: [9.5, 0] },
      { name: 'noise', example: 51, others: [38, 72] },
      {
        name: 'holds',
        example: '8 kg',
        others: ['14 place settings', '280 l'],
      },
      { name: 'width', example: 60, others: [45, 90] },
      { name: 'height', example: 85, others: [178, 82] },
      { name: 'depth', example: 58, others: [65, 55] },
      {
        name: 'door-opens',
        example: 'To the left',
        others: ['To the right', 'Either way', 'Downwards'],
      },
      {
        name: 'built-in',
        example: 'Stands free',
        others: ['Built in', 'Below the worktop'],
      },
      { name: 'spare-parts-until', example: 2034, others: [2030] },
      { name: 'bought-on', example: '2022-10-10', others: ['2025-01-20'] },
      {
        name: 'gaps',
        example: [
          '60 cm | It fits, but only just. It has to go in straight.',
          '61 cm | It fits.',
          '62 cm | It fits, with air on both sides.',
          '65 cm | It fits. A strip closes the rest.',
        ],
      },
      {
        name: 'programmes',
        example: [
          'Eco 40-60 | 208 | 44 | 0.49',
          'Mixed 40 °C | 95 | 52 | 0.72',
          'Quick 20 °C | 30 | 38 | 0.21',
          'Wool by hand | 42 | 60 | 0.24',
          'Cotton 90 °C | 135 | 58 | 2.1',
        ],
      },
    ],
    'home-decor': [
      {
        name: 'kind',
        example: 'Picture',
        others: ['Lamp', 'Rug', 'Vase', 'Cushion', 'Curtain', 'Mirror'],
      },
      { name: 'width', example: 70, others: [30, 200] },
      { name: 'height', example: 100, others: [45, 300] },
      { name: 'colour', example: 'Sand', others: ['Rust', 'Deep green'] },
      {
        name: 'material',
        example: 'Paper',
        others: ['Glass', 'Wool', 'Cotton', 'Ceramic', 'Brass'],
      },
      {
        name: 'style',
        example: 'Scandinavian',
        others: ['Boho', 'Modern', 'Country'],
      },
      { name: 'room', example: ['Living room', 'Hall'], others: [['Bedroom']] },
      { name: 'handmade', example: true, others: [false] },
      { name: 'can-be-washed', example: false, others: [true] },
      { name: 'frame-included', example: true, others: [false] },
      {
        name: 'room-pictures',
        example: [
          'drawn:chair:28:0 | Above a sofa in a flat in Lindenau',
          'drawn:lamp:40:0 | In a narrow hall, with a lamp above it',
          'drawn:frame:200:0 | Leaning on a chest of drawers',
        ],
      },
      {
        name: 'colour-matches',
        example: [
          'White and cream walls | 95 | It brings warmth into the room',
          'Grey sofa | 85 | A calm contrast',
          'Dark wood | 70 | Works with enough light',
          'Bright red | 30 | They fight for attention',
        ],
      },
      {
        name: 'sizes-on-the-wall',
        example: ['This one | 70 | 100', 'With the frame | 76 | 106'],
      },
    ],
    garden: [
      {
        name: 'kind',
        example: 'Shrub',
        others: [
          'Tree',
          'Perennial',
          'Bulb',
          'Vegetable',
          'Herb',
          'House plant',
        ],
      },
      {
        name: 'botanical-name',
        example: 'Lavandula angustifolia',
        others: ['Malus domestica', 'Hosta sieboldiana'],
      },
      { name: 'light', example: 'Full sun', others: ['Half shade', 'Shade'] },
      { name: 'water', example: 'Little', others: ['Now and then', 'A lot'] },
      { name: 'coldest-night-survived', example: -23, others: [5, -34] },
      { name: 'grows-to', example: 60, others: [400, 45] },
      { name: 'grows-wide-to', example: 50, others: [300, 80] },
      { name: 'flowers', example: ['Summer', 'Autumn'], others: [['Spring']] },
      { name: 'soil', example: 'Sandy', others: ['Loamy', 'Rich', 'Any'] },
      { name: 'pot-size', example: 2, others: [15, 0.5] },
      { name: 'good-for-bees', example: true, others: [false] },
      { name: 'poisonous-to-pets', example: false, others: [true] },
      { name: 'edible', example: false, others: [true] },
      {
        name: 'plant-year',
        example: [
          'January | 0 | Sleeps',
          'February | 1 | Look for broken twigs',
          'March | 2 | Cut it back by a third',
          'April | 3 | Best time to plant',
          'May | 3 | Plant, and water every other day',
          'June | 1 | Starts to flower',
          'July | 1 | In full flower, water only the roots',
          'August | 2 | Cut off what is over',
          'September | 3 | The second chance to plant',
          'October | 2 | Last days to plant',
          'November | 1 | Leaves on its feet',
          'December | 0 | Sleeps',
        ],
      },
      {
        name: 'plant-care',
        example: [
          'Place | At least six hours of sun',
          'Water in summer | Once a week, a can at a time',
          'Water in winter | Not at all',
          'Food | A handful of compost in March',
          'Doesn’t like | Wet feet',
        ],
      },
      {
        name: 'growth',
        example: [
          'When it arrives | 18 | 20',
          'In two years | 35 | 45',
          'Fully grown | 50 | 60',
        ],
      },
    ],
    'building-materials': [
      {
        name: 'kind',
        example: 'Brick',
        others: ['Timber', 'Insulation', 'Tile', 'Cement', 'Panel', 'Pipe'],
      },
      { name: 'covers', example: 1.44, others: [0.5, 12.5] },
      { name: 'pieces-in-a-pack', example: 8, others: [480, 1] },
      { name: 'length', example: 1200, others: [240, 3000] },
      { name: 'width', example: 600, others: [115, 100] },
      { name: 'thickness', example: 140, others: [71, 12.5] },
      { name: 'fire-class', example: 'A1', others: ['A2', 'B', 'C', 'D', 'E'] },
      { name: 'insulates-with', example: 0.035, others: [0.5, 0.13] },
      { name: 'weight-of-a-pack', example: 9.6, others: [1250, 25] },
      { name: 'for-outside', example: true, others: [false] },
      {
        name: 'lies-in',
        example: 'Eastmere yard',
        others: ['On the building site'],
      },
      { name: 'left-over-from-a-project', example: false, others: [true] },
      {
        name: 'technical-values',
        example: [
          'Thermal conductivity | 0.035 W/mK | EN 13162',
          'Fire class | A1, doesn’t burn | EN 13501-1',
          'Density | 38 kg/m³ | EN 1602',
          'Lets vapour through | µ = 1 | EN 12086',
          'Swallows sound | 5 kPa·s/m² | EN 29053',
        ],
      },
    ],
    tools: [
      {
        name: 'kind',
        example: 'Drill',
        others: [
          'Saw',
          'Sander',
          'Grinder',
          'Planer',
          'Measuring',
          'Hand tool',
        ],
      },
      {
        name: 'powered-by',
        example: 'Battery',
        others: ['Mains', 'Air', 'Petrol', 'Hand'],
      },
      { name: 'battery', example: '18 V', others: ['12 V', '36 V', 'None'] },
      { name: 'power', example: 750, others: [1400, 0] },
      { name: 'turns-a-minute', example: 2000, others: [11000, 550] },
      { name: 'torque', example: 62, others: [30, 135] },
      { name: 'holds', example: '1.5 to 13 mm', others: ['Discs of 125 mm'] },
      {
        name: 'weight',
        example: { value: 1.7, unit: 'kg' },
        others: [
          { value: 2.4, unit: 'kg' },
          { value: 5.8, unit: 'kg' },
        ],
      },
      { name: 'case-included', example: true, others: [false] },
      { name: 'brushless', example: true, others: [false] },
      {
        name: 'condition',
        example: 'Used',
        others: ['New', 'Like new', 'For repair'],
      },
      {
        name: 'for-hire-a-day',
        example: { amount: 14, currency: 'EUR' },
        others: [
          { amount: 28, currency: 'EUR' },
          { amount: 0, currency: 'EUR' },
        ],
      },
      {
        name: 'same-battery',
        example: [
          'Circular saw 165 mm',
          'Angle grinder 125 mm',
          'Impact driver',
          'Jigsaw',
          'Site lamp',
          'Leaf blower',
          'Vacuum cleaner',
        ],
      },
      {
        name: 'accessories',
        example: [
          'Drill bit 1.5 to 13 mm | Any with a round or six-sided shank.',
          'Screwdriver bit 1/4 inch | Directly, without the chuck.',
          'Hole saw up to 68 mm | In wood, slowly.',
          'Mixing paddle | Only for paint, not for mortar.',
        ],
      },
      {
        name: 'safety',
        example: [
          'Double insulated | Two layers between you and the current. No earth needed',
          'Stops when it jams | The clutch lets go before your wrist does',
          'Wear glasses | And ear protection from half an hour on',
        ],
      },
      {
        name: 'torque-curve',
        example: [
          '200 | 62',
          '400 | 60',
          '800 | 48',
          '1200 | 33',
          '1600 | 21',
          '2000 | 12',
        ],
      },
    ],
    groceries: [
      {
        name: 'contents',
        example: { value: 500, unit: 'g' },
        others: [
          { value: 1, unit: 'kg' },
          { value: 250, unit: 'g' },
        ],
      },
      { name: 'comes-from', example: 'AT', others: ['ES', 'IT'] },
      {
        name: 'grown',
        example: 'Organic',
        others: ['Conventional', 'Biodynamic'],
      },
      {
        name: 'kept',
        example: 'In the fridge',
        others: ['In a dry place', 'In the freezer'],
      },
      {
        name: 'best-before',
        example: '2026-03-21',
        others: ['2026-06-30', '2027-01-31'],
      },
      { name: 'days-it-stays-fresh', example: 12, others: [5, 300] },
      { name: 'kind-of-food', example: ['Vegetarian'], others: [['Vegan']] },
      { name: 'energy-for-100-g', example: 246, others: [42, 580] },
      { name: 'protein-for-100-g', example: 8.4, others: [1.2, 21] },
      { name: 'sugar-for-100-g', example: 3.1, others: [9.8, 0.4] },
      {
        name: 'packaging',
        example: 'Paper',
        others: ['Glass, with a deposit', 'Plastic', 'None'],
      },
      { name: 'weight-in-grams', example: 500, others: [1000, 250] },
      {
        name: 'nutrition-values',
        example: [
          'Energy | 246 kcal | 12 %',
          'Fat | 1.4 g | 2 %',
          'Carbohydrates | 47 g | 18 %',
          'of which sugar | 3.1 g | 3 %',
          'Fibre | 6.8 g | 27 %',
          'Protein | 8.4 g | 17 %',
          'Salt | 1.1 g | 18.5 %',
        ],
      },
      {
        name: 'allergens',
        example: [
          'Contains wheat',
          'Contains rye',
          'Contains milk',
          'May contain sesame',
          'May contain hazelnuts',
        ],
      },
      {
        name: 'recipe',
        example: [
          'Slice and toast | Two thick slices each, in a pan with butter.',
          'Fry the mushrooms | Hot, and without stirring for three minutes.',
          'Add thyme and garlic | One minute, then a spoon of crème fraîche.',
          'Pile it up | Salt last. Eat with a knife and fork.',
        ],
      },
      {
        name: 'substitutes',
        example: [
          'Rye bread, 500 g | From the same bakery | 4.2',
          'Spelt loaf, 750 g | Organic, too | 5.6',
          'Sliced wholemeal, 500 g | Vegan, too | 2.4',
        ],
      },
      {
        name: 'delivery-times',
        example: [
          '2026-03-10 | 07:00; 09:00; 18:00; 20:00',
          '2026-03-11 | 07:00; 09:00; 12:00; 18:00',
          '2026-03-12 | 18:00; 20:00',
        ],
      },
      {
        name: 'usual-price-per-kilogram',
        example: { amount: 10, currency: 'EUR' },
      },
    ],
    wine: [
      {
        name: 'kind',
        example: 'Red',
        others: ['White', 'Rosé', 'Sparkling', 'Sweet'],
      },
      { name: 'vintage', example: 2018, others: [2022, 2009] },
      {
        name: 'grapes',
        example: ['Merlot', 'Cabernet Franc'],
        others: [['Riesling'], ['Pinot Noir']],
      },
      {
        name: 'region',
        example: 'Upper Harbour Valley',
        others: ['Rivermouth Coast', 'Hollowdale'],
      },
      { name: 'country', example: 'AT', others: ['ES', 'IT'] },
      {
        name: 'winery',
        example: 'Marrowby Estate',
        others: ['The Copper Press', 'Tidewater Cellars'],
      },
      { name: 'alcohol', example: 13.5, others: [11, 14.5] },
      { name: 'taste', example: 'Dry', others: ['Off-dry', 'Sweet'] },
      { name: 'bottle', example: '0.75 l', others: ['1.5 l', '0.375 l'] },
      {
        name: 'aged-in',
        example: 'Oak',
        others: ['Steel', 'Clay', 'Concrete'],
      },
      { name: 'drink-from', example: 2023, others: [2023, 2015] },
      { name: 'drink-until', example: 2032, others: [2026, 2035] },
      { name: 'serve-at', example: 17, others: [9, 7] },
      { name: 'closed-with', example: 'Cork', others: ['Screw cap', 'Glass'] },
      {
        name: 'grown',
        example: 'Organic',
        others: ['Conventional', 'Biodynamic'],
      },
      { name: 'contains-sulphites', example: true, others: [true] },
      { name: 'points', example: 91, others: [88, 95] },
      {
        name: 'tasting-notes',
        example: [
          'Fruit | 85 | Black cherry, plum, a little orange peel',
          'Body | 75 | Fills the mouth, like whole milk',
          'Tannin | 60 | Dries the tongue, softer with food',
          'Acidity | 55 | Fresh, without being sour',
          'Oak | 40 | Vanilla and a hint of smoke',
        ],
      },
      {
        name: 'food-pairing',
        example: [
          'Lamb with rosemary',
          'Mushroom risotto',
          'Beef stew',
          'Hard cheese',
          'Roast aubergine',
          'Dark chocolate',
        ],
      },
      {
        name: 'vintages',
        example: [
          '2015 | 94',
          '2016 | 90',
          '2017 | 82',
          '2018 | 91',
          '2019 | 88',
          '2020 | 93',
          '2021 | 79',
          '2022 | 86',
        ],
      },
      {
        name: 'drinking-window',
        example: [
          '2023 | 1 | Still closed. Give it two hours of air',
          '2024 | 1 | Fruit first, tannin second',
          '2025 | 2 | Opens up within an hour',
          '2026 | 2 | Good with food',
          '2027 | 3 | Round, with leather and plum',
          '2028 | 3 | Its best years',
          '2029 | 3 | Its best years',
          '2030 | 2 | Softer, less fruit',
          '2031 | 1 | Drink what is left',
          '2032 | 0 | Too late for most bottles',
        ],
      },
    ],
    restaurants: [
      {
        name: 'kitchen',
        example: 'Italian',
        others: [
          'Japanese',
          'Austrian',
          'Indian',
          'Mexican',
          'Vegetarian',
          'Café',
        ],
      },
      {
        name: 'main-course-from',
        example: { amount: 14, currency: 'EUR' },
        others: [
          { amount: 9, currency: 'EUR' },
          { amount: 28, currency: 'EUR' },
        ],
      },
      { name: 'seats', example: 48, others: [16, 120] },
      { name: 'outside', example: 'Terrace', others: ['Garden', 'None'] },
      {
        name: 'for-kinds-of-eating',
        example: ['Vegetarian', 'Gluten-free'],
        others: [['Vegetarian', 'Vegan']],
      },
      { name: 'brings-food-home', example: true, others: [false] },
      { name: 'minutes-to-the-door', example: 35, others: [25, 55] },
      {
        name: 'smallest-order',
        example: { amount: 15, currency: 'EUR' },
        others: [
          { amount: 10, currency: 'EUR' },
          { amount: 30, currency: 'EUR' },
        ],
      },
      { name: 'takes-reservations', example: true, others: [false] },
      { name: 'step-free', example: true, others: [false] },
      { name: 'children-s-menu', example: true, others: [false] },
      {
        name: 'dogs',
        example: 'Welcome',
        others: ['Only outside', 'Not allowed'],
      },
      {
        name: 'menu-highlights',
        example: [
          'Tagliatelle with wild boar | Braised for six hours, with juniper | 18.5',
          'Aubergine from the oven | Smoked ricotta, tomatoes, mint. Vegetarian | 14',
          'Mussels in white wine | Only from October to April | 19.5',
          'Lemon tart | Baked every morning, gone by nine | 7',
        ],
      },
      {
        name: 'dish-options',
        example: [
          'Size | Small | 11',
          'Size | Large | 15',
          'Pasta | Tagliatelle | 0',
          'Pasta | Gluten-free penne | 2',
          'On top | Parmesan | 0',
          'On top | Burrata | 4.5',
          'On top | Nothing | 0',
        ],
      },
      {
        name: 'kitchen-allergens',
        example: ['Wheat', 'Milk', 'Eggs', 'Celery', 'Shellfish', 'Nuts'],
      },
      {
        name: 'kitchen-hours',
        example: [
          'Tuesday to Thursday | 17:30 to 23:00 | 21:30',
          'Friday and Saturday | 17:30 to 01:00 | 22:30',
          'Sunday | 12:00 to 21:00 | 20:00',
          'Monday | Closed | We are at the market',
        ],
      },
    ],
    pharmacy: [
      {
        name: 'active-substance',
        example: 'Ibuprofen',
        others: ['Cetirizine', 'Magnesium'],
      },
      { name: 'strength', example: '400 mg', others: ['10 mg', '300 mg'] },
      {
        name: 'form',
        example: 'Tablets',
        others: ['Syrup', 'Drops', 'Cream', 'Spray', 'Capsules'],
      },
      { name: 'in-a-pack', example: 20, others: [50, 100] },
      { name: 'prescription-needed', example: false, others: [true] },
      { name: 'from-age', example: 12, others: [6, 2] },
      { name: 'kept', example: 'Below 25 °C', others: ['In the fridge'] },
      { name: 'vegan', example: false, others: [true] },
      { name: 'contains-lactose', example: true, others: [false] },
      {
        name: 'pharmacy-number',
        example: 'PZ-0413377',
        others: ['PZ-8820014'],
      },
      {
        name: 'driving',
        example: 'No effect',
        others: ['Makes some people tired', 'Don’t drive'],
      },
      {
        name: 'dosage',
        example: [
          'Adults | 1 tablet, up to 3 times a day | At least six hours between two.',
          'From 12 years | 1 tablet, up to 2 times a day | With food and a glass of water.',
          'Under 12 years | Not this one | Ask for the syrup.',
          'Everybody | No longer than 4 days | If it still hurts, see a doctor.',
        ],
      },
      {
        name: 'interactions',
        example: [
          'Blood thinner warfarin | You bleed more easily. Ask us first.',
          'Aspirin | Together they irritate the stomach.',
          'Lithium | Its level in the blood rises. See your doctor.',
          'Blood pressure tablets | They may work less well.',
        ],
      },
      {
        name: 'leaflet',
        example: [
          'What it is for | Headache, toothache, cramps and fever.',
          'When not to take it | With a stomach ulcer, in the last three months of a pregnancy, or if you are allergic to aspirin.',
          'What may happen | One in ten people gets a stomach ache. Take it with food.',
          'Too much of it? | Call us or the poison line at once, even if you feel fine.',
          'How to keep it | Dry, below 25 °C, and where children can’t reach it.',
        ],
      },
    ],
    baby: [
      { name: 'from-month', example: 6, others: [0, 12] },
      { name: 'up-to', example: '36 months', others: ['9 kg', '105 cm'] },
      {
        name: 'kind',
        example: 'Pram',
        others: ['Car seat', 'Cot', 'Clothing', 'Toy', 'Feeding', 'Carrier'],
      },
      {
        name: 'size',
        example: '74/80',
        others: ['50/56', '62/68', '86/92', 'One size'],
      },
      {
        name: 'made-of',
        example: [{ name: 'Cotton', share: 100 }],
        others: [
          [{ name: 'Beech', share: 100 }],
          [
            { name: 'Polyester', share: 70 },
            { name: 'Cotton', share: 30 },
          ],
        ],
      },
      { name: 'washed-at', example: 60, others: [40, 30] },
      {
        name: 'condition',
        example: 'Good',
        others: ['New', 'Like new', 'Worn'],
      },
      { name: 'never-in-an-accident', example: true, others: [false] },
      { name: 'made-in', example: 2022, others: [2024, 2019] },
      { name: 'folds-up', example: true, others: [false] },
      {
        name: 'weight',
        example: { value: 7.8, unit: 'kg' },
        others: [
          { value: 0.3, unit: 'kg' },
          { value: 14, unit: 'kg' },
        ],
      },
      { name: 'smoke-free-home', example: true, others: [false] },
      { name: 'still-wished-for', example: 7, others: [3, 12] },
      {
        name: 'baby-safety',
        example: [
          'No parts to swallow | Nothing comes off that fits into a small mouth | Orrin Test House',
          'Nothing harmful inside | No lead, no softeners, no strong dyes | Orrin Test House',
          'Stands firmly | Doesn’t tip over on a slope of 12 degrees | Lumenary Labs',
        ],
      },
      {
        name: 'recalled',
        example: [
          'KB-2207 | A buckle can open. The maker sends a new one, free of charge.',
          'KB-2208 | A buckle can open. The maker sends a new one, free of charge.',
        ],
      },
    ],
    toys: [
      { name: 'from-age', example: 4, others: [8, 1, 12] },
      {
        name: 'kind',
        example: 'Building',
        others: [
          'Board game',
          'Doll',
          'Vehicle',
          'Puzzle',
          'Outdoor',
          'Cuddly toy',
        ],
      },
      { name: 'pieces', example: 480, others: [1000, 1] },
      { name: 'pieces-missing', example: 3, others: [0] },
      { name: 'players', example: '1', others: ['2 to 4'] },
      { name: 'batteries', example: 'None', others: ['AA', 'Built in'] },
      { name: 'loud', example: false, others: [true] },
      {
        name: 'condition',
        example: 'Good',
        others: ['New', 'Like new', 'Loved'],
      },
      { name: 'box', example: 'There', others: ['Torn', 'Missing'] },
      {
        name: 'made-of',
        example: 'Wood',
        others: ['Plastic', 'Cardboard', 'Fabric'],
      },
      { name: 'out-of-production-since', example: 2016, others: [2003] },
      { name: 'usual-pieces', example: 320 },
      {
        name: 'play-videos',
        example: [
          'Two children build the harbour | /demo/tour.mp4 | 1:48',
          'The crane lifts a ship | /demo/tour.mp4 | 0:32',
        ],
      },
      {
        name: 'completeness',
        example: [
          'All large parts | yes | Counted twice',
          'Small parts | no | Three grey ones are missing, none you see',
          'Figures | yes | All four, with hats',
          'Guide | yes | With a coffee stain',
          'Stickers | no | Were never put on, and are gone',
        ],
      },
      {
        name: 'toy-safety',
        example: [
          'CE mark | Meets the rules for toys in the EU',
          'Not under 3 years | Has parts that can be swallowed',
          'Water-based paint | Nothing comes off when somebody chews on it',
        ],
      },
    ],
    pets: [
      {
        name: 'animal',
        example: 'Dog',
        others: ['Cat', 'Rabbit', 'Bird', 'Horse', 'Fish', 'Reptile'],
      },
      {
        name: 'breed',
        example: 'Harbour terrier',
        others: ['European shorthair', 'Mixed breed'],
      },
      {
        name: 'born-on',
        example: '2024-05-18',
        others: ['2019-09-01', '2026-01-12'],
      },
      { name: 'sex', example: 'Female', others: ['Male'] },
      { name: 'neutered', example: true, others: [false] },
      { name: 'weight', example: 8.4, others: [4.1, 27] },
      { name: 'vaccinated', example: true, others: [false] },
      { name: 'microchip', example: true, others: [false] },
      {
        name: 'used-to-children',
        example: 'Yes',
        others: ['From school age', 'No'],
      },
      { name: 'used-to-cats', example: true, others: [false] },
      { name: 'can-stay-alone-for', example: 4, others: [0, 8] },
      { name: 'walks-a-day', example: 90, others: [0, 150] },
      { name: 'comes-from', example: 'Breeder', others: ['Shelter', 'Family'] },
      {
        name: 'breed-profile',
        example: [
          'Energy | 85 | Needs an hour and a half outside, also in the rain',
          'Learns quickly | 90 | And gets bored just as quickly',
          'Easy to groom | 70 | A brush once a week',
          'Quiet | 35 | Tells you about every postman',
          'Easy with guests | 80 | Everybody is a friend after a minute',
        ],
      },
      {
        name: 'health-tests',
        example: [
          '2026-02-20 | General check | Healthy, good weight | Dr. Halloran',
          '2025-12-04 | Hips, by X-ray | Free | Lindenau Animal Clinic',
          '2025-06-11 | Vaccination, second | Next one in June 2026 | Dr. Halloran',
          '2025-06-11 | Eyes | Clear | Dr. Halloran',
        ],
      },
      {
        name: 'parents',
        example: [
          'Juniper | Mother, 5 years | Calm, sleeps on the stairs | yes',
          'Captain | Father, 4 years | Lives on a boat, loves everybody | no',
        ],
      },
      {
        name: 'temperament',
        example: [
          'With children | 90 | Lets them pull an ear, and walks away when it is enough',
          'With other dogs | 75 | Friendly, but not when there is food',
          'On the lead | 60 | Still pulls towards ducks',
          'Alone at home | 70 | Four hours, with a toy',
        ],
      },
      {
        name: 'chips',
        example: [
          '040096100123456 | Registered to the seller in May 2024. Not reported missing.',
        ],
      },
    ],
    livestock: [
      {
        name: 'animal',
        example: 'Dairy cow',
        others: ['Beef cattle', 'Sheep', 'Goat', 'Pig', 'Hen', 'Horse'],
      },
      {
        name: 'breed',
        example: 'Brown Alpine',
        others: ['Blackface', 'Spotted Marsh pig'],
      },
      { name: 'born-on', example: '2022-02-14', others: ['2025-03-30'] },
      { name: 'sex', example: 'Female', others: ['Male', 'Castrated'] },
      { name: 'weight', example: 640, others: [72, 810] },
      { name: 'heads-in-the-lot', example: 1, others: [24, 200] },
      {
        name: 'ear-tag',
        example: 'AT 512 044 117',
        others: ['DE 09 331 2207'],
      },
      { name: 'in-calf', example: 'Yes', others: ['No', 'Not checked'] },
      { name: 'next-birth', example: '2026-05-20', others: ['2026-04-02'] },
      { name: 'milk-a-year', example: 8400, others: [0, 640] },
      {
        name: 'fed-with',
        example: ['Grass', 'Hay'],
        others: [['Silage', 'Grain']],
      },
      { name: 'organic-farm', example: true, others: [false] },
      {
        name: 'free-of-disease',
        example: ['BVD', 'IBR'],
        others: [['Scrapie']],
      },
      {
        name: 'pedigree',
        example: [
          'Beacon | Father | 118 | Easy births',
          'Alma | Mother | 112 | 9,100 kg in her best year',
          'Harbour King | Father’s father | 121 | Good feet',
          'Linde | Mother’s mother | 109 | Eleven calves',
        ],
      },
      {
        name: 'milk-by-year',
        example: ['2022 | 6900', '2023 | 7800', '2024 | 8650', '2025 | 8400'],
      },
      {
        name: 'vet-checks',
        example: [
          'Fit for transport | Walks freely, no fever | Dr. Tarrant | 2026-03-02',
          'Free of BVD | Ear notch, negative | Lab Westbrook | 2026-02-18',
          'Udder | All four quarters healthy | Dr. Tarrant | 2026-03-02',
        ],
      },
      {
        name: 'movement-videos',
        example: [
          'Walking, from the side | /demo/tour.mp4 | 0:24',
          'Walking, from behind | /demo/tour.mp4 | 0:20',
          'With the herd | /demo/tour.mp4 | 1:05',
        ],
      },
      {
        name: 'herd',
        example: [
          'Herd | 62 cows, all born here',
          'Housing | Open barn, outside from April to October',
          'Milked | By robot, 2.7 times a day',
          'Horns | Without, by breeding',
          'Transport | The buyer’s, or 1.20 a kilometre',
        ],
      },
    ],
    art: [
      {
        name: 'artist',
        example: 'Oona Fairwind',
        others: ['Piet Lantern', 'Unknown'],
      },
      { name: 'made-in', example: 2019, others: [1962, 2024] },
      {
        name: 'technique',
        example: 'Oil on canvas',
        others: [
          'Watercolour',
          'Print',
          'Photograph',
          'Drawing',
          'Sculpture',
          'Mixed',
        ],
      },
      { name: 'width', example: 80, others: [30, 150] },
      { name: 'height', example: 60, others: [42, 200] },
      {
        name: 'signed',
        example: 'On the back',
        others: ['On the front', 'Not signed'],
      },
      { name: 'copies-made', example: 1, others: [50, 250] },
      { name: 'number-of-this-one', example: '1 of 1', others: ['12 of 50'] },
      { name: 'framed', example: true, others: [false] },
      {
        name: 'style',
        example: 'Abstract',
        others: ['Landscape', 'Portrait', 'Still life', 'Street'],
      },
      {
        name: 'condition',
        example: 'Perfect',
        others: ['Small marks', 'Restored'],
      },
      {
        name: 'weight',
        example: { value: 3.2, unit: 'kg' },
        others: [
          { value: 0.2, unit: 'kg' },
          { value: 14, unit: 'kg' },
        ],
      },
      {
        name: 'about-the-artist',
        example: [
          'Oona Fairwind | Oil, salt and a palette knife | Born in Rivermouth in 1981. Paints outside until the paint freezes. Shown in Westbrook, Lindenau and three lighthouses.',
        ],
      },
      {
        name: 'provenance',
        example: [
          '2019 | Studio of the artist | Photograph with the artist',
          '2020 | Gallery Copper Row, Westbrook | Invoice',
          '2021 | Private collection, Lindenau | Invoice and letter',
        ],
      },
      {
        name: 'wall-sizes',
        example: ['The picture | 80 | 60', 'With its frame | 88 | 68'],
      },
      {
        name: 'edition',
        example: [
          'Printed | 50, and 5 for the artist',
          'This one | Number 12',
          'Paper | Cotton, 310 g',
          'Printed by | Studio Lantern, Eastmere',
          'Plates | Destroyed in 2020',
        ],
      },
      {
        name: 'art-certificates',
        example: [
          'By the artist’s own hand | Signed, with a photograph of the work | Oona Fairwind | 2019-10-04',
          'In the catalogue of works | Number 212 | Gallery Copper Row | 2020-01-15',
        ],
      },
    ],
    antiques: [
      { name: 'made-around', example: 1780, others: [1890, 1925] },
      {
        name: 'style',
        example: 'Baroque',
        others: [
          'Classicism',
          'Biedermeier',
          'Art nouveau',
          'Art deco',
          'Mid-century',
        ],
      },
      {
        name: 'kind',
        example: 'Furniture',
        others: ['Clock', 'Porcelain', 'Silver', 'Carpet', 'Lamp', 'Book'],
      },
      {
        name: 'material',
        example: 'Walnut',
        others: ['Oak', 'Mahogany', 'Silver', 'Porcelain', 'Bronze'],
      },
      {
        name: 'comes-from',
        example: 'A farmhouse near Hollowdale',
        others: ['An estate in Westbrook'],
      },
      { name: 'width', example: 118, others: [24, 62] },
      { name: 'height', example: 96, others: [41, 180] },
      { name: 'depth', example: 54, others: [16, 40] },
      {
        name: 'condition',
        example: 'Restored',
        others: ['Untouched', 'Needs repair', 'Changed later'],
      },
      { name: 'marks', example: 'Stamped twice on the back', others: ['None'] },
      { name: 'woodworm', example: 'Never', others: ['Treated', 'Active'] },
      { name: 'works', example: true, others: [false] },
      {
        name: 'periods',
        example: [
          '1700 | 0 | Baroque: the legs would be turned',
          '1720 | 0 | Baroque: the curves would be deeper',
          '1740 | 1 | Rococo: no shells on this one',
          '1760 | 2 | Late rococo: the locks fit',
          '1780 | 3 | Classicism: straight legs, thin inlays',
          '1800 | 2 | Classicism: the veneer is a little thick for that',
          '1820 | 1 | Biedermeier: would be plainer',
          '1840 | 0 | Biedermeier: the nails are older',
        ],
      },
      {
        name: 'condition-points',
        example: [
          'Top | 48 | 24 | Original veneer, one crack closed in 1998.',
          'Handles | 50 | 48 | Four of six are original.',
          'Back leg | 72 | 80 | 6 cm replaced, in the same wood.',
        ],
      },
      {
        name: 'restorations',
        example: [
          '2017 | Shellac polished by hand | Workshop Harlow | yes',
          '1998 | Crack in the top closed | Workshop Harlow | yes',
          'Around 1930 | Leg replaced | Unknown | no',
        ],
      },
      {
        name: 'former-homes',
        example: [
          '1780 to 1911 | Mill at the weir, Hollowdale | List of the inheritance',
          '1911 to 1978 | A doctor’s practice in Westbrook | Photograph of 1934',
          'Since 1978 | The seller’s family | Told by the grandmother',
        ],
      },
      {
        name: 'expert-opinions',
        example: [
          'Dr. Edda Marlin | Furniture of the 18th century | “An honest piece from around 1780. The leg was replaced well, the lock is the first one. I would rather oil it than polish it.”',
        ],
      },
    ],
    collectibles: [
      {
        name: 'kind',
        example: 'Trading card',
        others: [
          'Stamp',
          'Comic',
          'Figure',
          'Model car',
          'Postcard',
          'Autograph',
        ],
      },
      {
        name: 'series',
        example: 'Lantern Legends',
        others: ['Harbour Heroes, first edition'],
      },
      { name: 'number-in-the-series', example: '24 of 151', others: ['7'] },
      { name: 'printed-in', example: 1998, others: [1974, 2020] },
      { name: 'grade', example: 8.5, others: [10, 5] },
      {
        name: 'graded-by',
        example: 'Orrin Grading',
        others: ['Lumenary Grading', 'Not graded'],
      },
      { name: 'copies-known', example: 1200, others: [38, 45000] },
      { name: 'language', example: ['en'], others: [['de'], ['es']] },
      { name: 'in-its-packaging', example: true, others: [false] },
      { name: 'printing-mistake', example: false, others: [true] },
      {
        name: 'kept',
        example: 'In a sleeve',
        others: ['In a hard case', 'In an album', 'Loose'],
      },
      {
        name: 'copies-by-grade',
        example: [
          'Grade 10 | 14',
          'Grade 9 | 96',
          'Grade 8, like this one | 310',
          'Grade 7 | 420',
          'Lower grades | 360',
        ],
      },
      {
        name: 'past-sales',
        example: [
          '2020 | 85',
          '2021 | 240',
          '2022 | 190',
          '2023 | 165',
          '2024 | 180',
          '2025 | 205',
        ],
      },
      {
        name: 'set-parts',
        example: [
          '1, The Lighthouse | yes | Grade 7',
          '2, The Ferry | yes | Grade 8',
          '3, The Storm | no | The rare one',
          '4, The Keeper | yes | Grade 8.5, the star of the lot',
          '5, The Return | no | Easy to find',
        ],
      },
      {
        name: 'close-ups',
        example: [
          'drawn:frame:210:0 | The front, in daylight',
          'drawn:frame:210:1 | The back, without marks',
          'drawn:frame:210:2 | The upper left corner, ten times larger',
        ],
      },
    ],
    coins: [
      {
        name: 'face-value',
        example: '5 crowns',
        others: ['1 thaler', '20 pence'],
      },
      { name: 'made-in', example: 1898, others: [1764, 2021] },
      {
        name: 'metal',
        example: 'Silver',
        others: ['Gold', 'Copper', 'Nickel', 'Platinum'],
      },
      { name: 'fineness', example: 900, others: [999.9, 750] },
      { name: 'weight-in-grams', example: 27.8, others: [31.1, 7.98] },
      { name: 'diameter', example: 38, others: [32.7, 22] },
      {
        name: 'grade',
        example: 'Very fine',
        others: ['Fine', 'Extremely fine', 'Uncirculated', 'Proof'],
      },
      {
        name: 'minted-at',
        example: 'Westbrook',
        others: ['Eastmere, letter E'],
      },
      { name: 'edge', example: 'Lettered', others: ['Smooth', 'Reeded'] },
      { name: 'cleaned', example: false, others: [true] },
      { name: 'certificate', example: false, others: [true] },
      {
        name: 'metal-content',
        example: [
          'Silver | 25.02 g, that is 0.804 ounces',
          'Rest | Copper, so it wears less',
          'Magnetic | No',
          'Rings | High and long when it falls on wood',
        ],
      },
      {
        name: 'metal-worth',
        example: [
          'October | 21.4',
          'November | 22.1',
          'December | 20.8',
          'January | 23.5',
          'February | 24.9',
          'March | 24.2',
        ],
      },
      {
        name: 'mint',
        example: [
          'Mint | Westbrook, letter W below the date',
          'Engraver | I. Copper, initials on the shoulder',
          'Made | 214,000 pieces',
          'Survived | About 6,000, most were melted in 1916',
          'Variant | Small date, the rarer one',
        ],
      },
    ],
    handmade: [
      {
        name: 'kind',
        example: 'Pottery',
        others: [
          'Jewellery',
          'Knitwear',
          'Woodwork',
          'Leather',
          'Soap',
          'Paper',
        ],
      },
      {
        name: 'made-of',
        example: 'Stoneware',
        others: ['Merino wool', 'Olive wood'],
      },
      { name: 'days-until-it-is-ready', example: 10, others: [21, 0] },
      {
        name: 'made-by',
        example: 'One person',
        others: ['A family', 'A workshop'],
      },
      { name: 'every-one-is-different', example: true, others: [false] },
      { name: 'can-be-personalised', example: true, others: [false] },
      { name: 'letters-that-fit', example: 18, others: [0, 40] },
      { name: 'colour', example: 'Sand', others: ['Indigo', 'Moss'] },
      { name: 'food-safe', example: true, others: [false] },
      { name: 'dishwasher', example: true, others: [false] },
      { name: 'made-in', example: 'Lindenau', others: ['Saint Orla'] },
      {
        name: 'about-the-maker',
        example: [
          'Tilda Moss | Stoneware, since 2009 | Used to draw bridges for a living. The kiln stands in a former bakery, and is fired on Thursdays. If a cup tilts a little, it was a Friday.',
        ],
      },
      {
        name: 'making-of',
        example: [
          'Day 1 | Thrown | On the wheel, one after the other.',
          'Day 3 | Turned | The foot gets its edge, the maker’s sign goes in.',
          'Day 6 | First fire | 950 °C, for a whole night.',
          'Day 8 | Glazed and fired again | 1,240 °C. Now it holds water.',
          'Day 10 | Packed | In paper, without plastic.',
        ],
      },
    ],
    tickets: [
      {
        name: 'kind',
        example: 'Concert',
        others: ['Theatre', 'Football', 'Festival', 'Comedy', 'Musical'],
      },
      {
        name: 'day',
        example: '2026-05-16',
        others: ['2026-04-24', '2026-07-03'],
      },
      { name: 'starts-at', example: '20:00', others: ['19:30', '15:30'] },
      { name: 'doors-open-at', example: '18:30', others: ['19:00'] },
      {
        name: 'venue',
        example: 'Harbour Hall',
        others: ['Old Mint Theatre', 'Westbrook Stadium'],
      },
      {
        name: 'city',
        example: 'Port Alder',
        others: ['Eastmere', 'Westbrook'],
      },
      {
        name: 'seat',
        example: 'Block C, row 8, seats 14 and 15',
        others: ['Standing'],
      },
      { name: 'tickets', example: 2, others: [1, 4] },
      {
        name: 'price-printed-on-it',
        example: { amount: 68, currency: 'EUR' },
        others: [
          { amount: 24, currency: 'EUR' },
          { amount: 115, currency: 'EUR' },
        ],
      },
      {
        name: 'comes-as',
        example: 'On the phone',
        others: ['Paper', 'To print'],
      },
      { name: 'may-be-passed-on', example: true, others: [false] },
      { name: 'from-age', example: 6, others: [0, 16] },
      {
        name: 'blocks',
        example: [
          'Stage | 10 | 0 | 20 | 7 | Nobody sits here',
          'Block A | 4 | 9 | 10 | 11 | From 118, 6 seats left',
          'Block B | 15 | 9 | 10 | 11 | From 118, sold out',
          'Block C | 26 | 9 | 10 | 11 | From 92, 14 seats left. Your seats are here',
          'Balcony | 4 | 22 | 32 | 6 | From 48, 60 seats left',
          'Standing | 4 | 29 | 32 | 5 | 35, as long as there is room',
        ],
      },
      {
        name: 'seat-views',
        example: [
          'drawn:person:260:0 | The stage, from row 8',
          'drawn:screen:260:0 | The screen on the left',
          'drawn:person:260:1 | Standing up, everybody in front stands, too',
        ],
      },
      {
        name: 'entry-rules',
        example: [
          'Bags | Up to A4. Larger ones cost 3 at the cloakroom.',
          'Your ID | The name on the ticket counts. Bring something with a photo.',
          'Children | From 6 years, up to 14 with a grown-up. Ear protection is free at the door.',
          'Late? | Between two songs somebody brings you to your seat.',
          'Not allowed | Cameras with large lenses, glass bottles, umbrellas.',
        ],
      },
      {
        name: 'price-tiers',
        example: [
          'Standing | 35 | You came to dance. | Any place in the back half',
          'Balcony | 48 | You like to see everything. | A numbered seat; A view over everybody',
          'Front | 118 | You want to see the strings. | A numbered seat; Rows 1 to 8; An entrance of your own',
        ],
      },
      {
        name: 'line-up',
        example: [
          'Low Tide | 20:00 | Two voices and a cello',
          'The Copper Row | 21:00 | The whole new record, then the old songs',
          'After-show in the foyer | 23:00 | Records until one o’clock',
        ],
      },
      {
        name: 'around-the-venue',
        example: [
          'Tram stop Harbour Hall | 0.2 | Line 2, every six minutes until one o’clock',
          'Car park P3 | 0.6 | 8 for the evening, full an hour before',
          'Entrance for wheelchairs | 0.05 | On the side of the river, ring the bell',
        ],
      },
    ],
    events: [
      {
        name: 'kind',
        example: 'Conference',
        others: ['Workshop', 'Fair', 'Meetup', 'Market', 'Lecture'],
      },
      {
        name: 'from-day',
        example: '2026-04-22',
        others: ['2026-05-09', '2026-06-13'],
      },
      { name: 'to-day', example: '2026-04-23', others: ['2026-05-09'] },
      { name: 'starts-at', example: '09:00', others: ['18:30'] },
      { name: 'venue', example: 'Old Mint, Westbrook', others: ['Online'] },
      { name: 'people-expected', example: 320, others: [45, 4000] },
      { name: 'places-left', example: 84, others: [6, 1200] },
      { name: 'language', example: ['en'], others: [['de'], ['en', 'es']] },
      { name: 'food-included', example: true, others: [false] },
      { name: 'step-free', example: true, others: [false] },
      { name: 'recorded', example: true, others: [false] },
      {
        name: 'for-whom',
        example: 'People who run small shops',
        others: ['Everybody'],
      },
      {
        name: 'agenda',
        example: [
          'Doors open, coffee | 08:30 | Foyer | Everybody',
          'What people buy when nobody watches | 09:15 | Large hall | Edda Marlin',
          'Photos of small things, by hand | 11:00 | Room 2 | Jonte Pike',
          'Lunch outside | 12:30 | Courtyard | Bring your neighbour',
          'Returns: the honest numbers | 14:00 | Large hall | Noor Halloran',
        ],
      },
      {
        name: 'speakers',
        example: [
          'Edda Marlin | Watches shoppers for a living | What people buy when nobody watches',
          'Jonte Pike | Photographs jewellery | Small things, large pictures',
          'Noor Halloran | Keeps the books of 40 shops | What returns really cost',
        ],
      },
      {
        name: 'ticket-types',
        example: [
          'Online | 29 | You can’t travel. | All talks live; Recordings for a year',
          'One day | 89 | One day is enough. | All talks of the day; Lunch and coffee',
          'Both days | 149 | You want to meet people. | All talks; Lunch and coffee; The evening on the boat; Recordings for a year',
        ],
      },
      {
        name: 'ways-to-the-event',
        example: [
          'Central station | 0.9 | Twelve minutes on foot, always along the river',
          'Bus stop Old Mint | 0.1 | Lines 14 and 31',
          'Hotel at the bridge | 0.3 | Rooms kept free until April 1',
        ],
      },
      { name: 'people-last-time', example: 240 },
    ],
    travel: [
      {
        name: 'kind',
        example: 'Hotel',
        others: ['Flight', 'Tour', 'Cruise', 'Holiday flat', 'Train'],
      },
      { name: 'nights', example: 7, others: [3, 14] },
      {
        name: 'place',
        example: 'Saint Orla, by the sea',
        others: ['Hollowdale, in the mountains'],
      },
      { name: 'from-day', example: '2026-06-06', others: ['2026-09-12'] },
      {
        name: 'board',
        example: 'Breakfast',
        others: ['Half board', 'Full board', 'None'],
      },
      { name: 'stars', example: 4, others: [3, 5] },
      { name: 'people', example: 2, others: [4, 1] },
      {
        name: 'luggage',
        example: '23 kg and hand luggage',
        others: ['Hand luggage only'],
      },
      {
        name: 'cancel-for-free-until',
        example: '2026-05-23',
        others: ['2026-08-29'],
      },
      { name: 'to-the-beach', example: 250, others: [0, 1200] },
      { name: 'transfer-included', example: true, others: [false] },
      {
        name: 'languages-at-the-desk',
        example: ['en', 'de'],
        others: [['es', 'en']],
      },
      {
        name: 'itinerary',
        example: [
          'Day 1 | Arrival | A van waits at the airport. Dinner on the terrace.',
          'Day 2 | The old town | On foot with Mara, who grew up there. Three hours.',
          'Day 3 | Free | Swim, or borrow a bicycle at the desk.',
          'Day 4 | By boat to the seals | Take a jacket. Back at four.',
          'Day 5 | Home | Breakfast at any time, the van leaves at ten.',
        ],
      },
      {
        name: 'rooms-offered',
        example: [
          'To the courtyard | 18 m², quiet, a double bed',
          'To the sea | 22 m², with a balcony',
          'For a family | 34 m², two rooms and a bunk bed',
          'Under the roof | 40 m², a bath with a view, no lift',
        ],
      },
      {
        name: 'flights',
        example: [
          '06:10 to 08:25 | Direct, the cheapest one',
          '11:40 to 13:55 | Direct',
          '14:20 to 19:05 | One change of 70 minutes in Eastmere',
          '20:15 to 22:30 | Direct, you miss the dinner',
        ],
      },
      {
        name: 'included',
        example: [
          'Seven nights | yes | With clean towels every other day',
          'Breakfast | yes | From seven to eleven',
          'Transfer from the airport | yes | 35 minutes',
          'Lunch and dinner | no | Three good places on the same street',
          'Visitor’s tax | no | 2.20 a night, paid there',
        ],
      },
      {
        name: 'weather',
        example: [
          'January | 0 | 9 °C, storms',
          'February | 0 | 10 °C, rain every other day',
          'March | 1 | 13 °C, first flowers',
          'April | 1 | 16 °C, empty beaches',
          'May | 2 | 20 °C, sea still cold',
          'June | 3 | 25 °C, sea 20 °C',
          'July | 2 | 30 °C, crowded',
          'August | 2 | 31 °C, very crowded',
          'September | 3 | 26 °C, sea 23 °C',
          'October | 2 | 21 °C, a shower now and then',
          'November | 1 | 15 °C, many places closed',
          'December | 0 | 11 °C, lights in the harbour',
        ],
      },
      {
        name: 'entry-papers',
        example: [
          'ID or passport | Valid until the day you leave. For some countries, six months longer.',
          'Visa | Not for up to 90 days with an EU passport.',
          'Vaccinations | None needed. Against tetanus is always a good idea.',
          'Children | Need their own ID, and a letter if only one parent travels.',
          'Driving | Your own licence is enough. Bring a card for the deposit.',
        ],
      },
    ],
    experiences: [
      {
        name: 'kind',
        example: 'Food',
        others: ['Outdoors', 'Craft', 'Culture', 'Water', 'At night'],
      },
      { name: 'takes', example: 180, others: [90, 420] },
      { name: 'group-up-to', example: 8, others: [2, 20] },
      { name: 'language', example: ['en', 'es'], others: [['de']] },
      { name: 'from-age', example: 10, others: [0, 18] },
      {
        name: 'how-hard',
        example: 'Easy',
        others: ['You will sweat', 'For sporty people'],
      },
      {
        name: 'meets-at',
        example: 'The blue door on Ferry Quay',
        others: ['Lighthouse car park'],
      },
      {
        name: 'in-the-rain',
        example: 'Takes place',
        others: ['Moves to another day', 'Moves inside'],
      },
      { name: 'food-included', example: true, others: [false] },
      { name: 'cancel-for-free-until', example: 24, others: [72, 2] },
      { name: 'step-free', example: false, others: [true] },
      { name: 'guests-a-tour', example: 6, others: [2] },
      {
        name: 'tour-times',
        example: [
          '2026-03-13 | 10:00; 15:00',
          '2026-03-14 | 10:00; 13:00; 16:00',
          '2026-03-15 | 11:00',
        ],
      },
      {
        name: 'meeting-points',
        example: [
          'Blue door on Ferry Quay | 0.05 | Here. Look for a red umbrella',
          'Tram stop Old Market | 0.3 | Line 2',
          'Toilets | 0.1 | In the market hall, free',
        ],
      },
      {
        name: 'guide',
        example: [
          'Mara Quay | Fish, tides and smugglers | Went out with the boats for eleven years. Now takes people to the four kitchens she still trusts, and always runs a little late.',
        ],
      },
      {
        name: 'what-to-bring',
        example: [
          'Shoes you can walk in | The stones are wet',
          'A jacket | There is always wind at the quay',
          'Water | Half a litre is enough',
          'An empty stomach | Four stops, four plates',
        ],
      },
    ],
    jobs: [
      {
        name: 'job-title',
        example: 'Nurse for the night shift',
        others: ['Baker', 'Bookkeeper'],
      },
      { name: 'hours-a-week', example: 38, others: [20, 40] },
      {
        name: 'contract',
        example: 'Permanent',
        others: ['For a year', 'Internship', 'By the hour'],
      },
      {
        name: 'pay-a-month',
        example: { amount: 3400, currency: 'EUR' },
        others: [
          { amount: 2600, currency: 'EUR' },
          { amount: 5200, currency: 'EUR' },
        ],
      },
      {
        name: 'place',
        example: 'Westbrook',
        others: ['Port Alder', 'From home'],
      },
      {
        name: 'from-home',
        example: 'Two days a week',
        others: ['Never', 'Always'],
      },
      { name: 'starts', example: '2026-05-01', others: ['2026-04-01'] },
      { name: 'days-off', example: 30, others: [28] },
      {
        name: 'experience',
        example: 'Some years',
        others: ['None needed', 'Many years'],
      },
      { name: 'languages', example: ['en'], others: [['de'], ['en', 'es']] },
      { name: 'apply-until', example: '2026-04-10', others: ['2026-03-31'] },
      { name: 'company-size', example: 85, others: [12, 2400] },
      {
        name: 'employer',
        example: [
          'Clinic at the Weir | 85 people look after 60 beds | The shifts are planned six weeks ahead, and stay as they are. There is a kitchen of our own, and somebody who fixes your bicycle on Thursdays.',
        ],
      },
      {
        name: 'benefits',
        example: [
          '30 days off',
          'Your birthday, too',
          'Train ticket paid',
          'Childcare next door',
          'Four weeks of training a year',
        ],
      },
      {
        name: 'skills-asked',
        example: [
          'Care for people | 100 | Three years on a ward, or trained for it',
          'Stay calm | 80 | You are alone with 20 people from ten to six',
          'Write it down | 60 | A computer, but an easy one',
          'Spanish | 30 | Some of the patients speak nothing else',
        ],
      },
      {
        name: 'interview-steps',
        example: [
          'Within a week | A call | Twenty minutes with the head of the team.',
          'A week later | A visit | You see the ward, and meet two who work there.',
          'Whenever you like | A paid trial shift | Four hours, so both sides know.',
          'Two days later | An answer | A yes, or an honest reason.',
        ],
      },
    ],
    freelancers: [
      {
        name: 'works-as',
        example: 'Designer',
        others: [
          'Developer',
          'Photographer',
          'Writer',
          'Consultant',
          'Illustrator',
        ],
      },
      {
        name: 'price-for-an-hour',
        example: { amount: 85, currency: 'EUR' },
        others: [
          { amount: 45, currency: 'EUR' },
          { amount: 140, currency: 'EUR' },
        ],
      },
      {
        name: 'price-for-a-day',
        example: { amount: 640, currency: 'EUR' },
        others: [
          { amount: 340, currency: 'EUR' },
          { amount: 1050, currency: 'EUR' },
        ],
      },
      {
        name: 'works-from',
        example: 'From home',
        others: ['At your place', 'Both'],
      },
      { name: 'lives-in', example: 'Lindenau', others: ['Port Alder'] },
      {
        name: 'languages',
        example: ['en', 'de'],
        others: [['en'], ['es', 'en']],
      },
      { name: 'years-doing-this', example: 9, others: [2, 22] },
      { name: 'hours-a-week-free', example: 20, others: [8, 40] },
      { name: 'answers-within-hours', example: 3, others: [24] },
      { name: 'projects-done', example: 64, others: [5, 210] },
      {
        name: 'tools',
        example: ['Pencil', 'Vector drawing'],
        others: [['Notebook', 'Recorder']],
      },
      { name: 'rounds-of-changes', example: 2, others: [1, 3] },
      {
        name: 'portfolio',
        example: [
          'drawn:book:300:0 | A cookbook for a harbour kitchen, 140 pages',
          'drawn:bottle:90:0 | Labels for four juices',
          'drawn:screen:210:0 | A timetable people understand',
        ],
      },
      {
        name: 'packages',
        example: [
          'A quick one | 280 | One page or one idea. | One draft; One round of changes; Done in 5 days',
          'The usual | 950 | A small shop that starts. | Two drafts; Two rounds of changes; All files; Done in 3 weeks',
          'All of it | 2400 | You want to stop thinking about it. | Three drafts; Changes until it fits; All files; Help for half a year',
        ],
      },
      {
        name: 'rates',
        example: [
          'Drawing and design | 85 | At least two hours',
          'Meetings | 60 | The first half hour is free',
          'Weekend | 125 | Only if it burns',
          'Travel | 40 | By train, with a laptop open',
        ],
      },
      {
        name: 'busy-days',
        example: ['2026-03-09 | 2026-03-20', '2026-04-06 | 2026-04-10'],
      },
      { name: 'others-answer-within', example: 19 },
    ],
    'home-services': [
      {
        name: 'trade',
        example: 'Plumber',
        others: [
          'Electrician',
          'Painter',
          'Cleaner',
          'Gardener',
          'Joiner',
          'Mover',
        ],
      },
      {
        name: 'price-for-an-hour',
        example: { amount: 58, currency: 'EUR' },
        others: [
          { amount: 24, currency: 'EUR' },
          { amount: 95, currency: 'EUR' },
        ],
      },
      {
        name: 'way-there',
        example: { amount: 25, currency: 'EUR' },
        others: [
          { amount: 0, currency: 'EUR' },
          { amount: 45, currency: 'EUR' },
        ],
      },
      { name: 'comes-within', example: 3, others: [0, 14] },
      { name: 'works-up-to', example: 30, others: [12, 80] },
      {
        name: 'in-an-emergency',
        example: 'At night, too',
        others: ['In the daytime', 'No'],
      },
      { name: 'people-who-come', example: 2, others: [1, 5] },
      { name: 'years-doing-this', example: 14, others: [3, 41] },
      { name: 'guarantee', example: 5, others: [2, 1] },
      {
        name: 'insured-up-to',
        example: { amount: 3000000, currency: 'EUR' },
        others: [{ amount: 1000000, currency: 'EUR' }],
      },
      { name: 'bring-their-own-material', example: true, others: [false] },
      {
        name: 'service-area',
        example: [
          'Westbrook | 4 | The way is free',
          'Lindenau | 14 | 25 for the way',
          'Hollowdale | 28 | 25 for the way, only on Tuesdays',
        ],
      },
      {
        name: 'licences',
        example: [
          'Master of the trade | May work on gas and water, and train others | Chamber of Trades, Westbrook | 2026-01-12',
          'Liability insurance | Pays if a pipe bursts, up to 3 million | Harbour Mutual | 2026-01-02',
        ],
      },
      {
        name: 'work-examples',
        example: [
          'drawn:house:30:0 | A bathroom of 1974, before',
          'drawn:house:200:0 | The same bathroom, eleven days later',
          'drawn:tool:200:0 | New pipes, before the wall was closed',
        ],
      },
      {
        name: 'time-windows',
        example: [
          '2026-03-11 | 08:00; 13:00',
          '2026-03-12 | 08:00; 10:00; 15:00',
          '2026-03-16 | 13:00',
        ],
      },
    ],
    healthcare: [
      {
        name: 'kind',
        example: 'Doctor',
        others: [
          'Dentist',
          'Physiotherapy',
          'Psychotherapy',
          'Midwife',
          'Optician',
        ],
      },
      {
        name: 'field',
        example: 'Knees and shoulders',
        others: ['Teeth of children', 'Sleep'],
      },
      { name: 'next-appointment-in', example: 4, others: [1, 38] },
      { name: 'an-appointment-takes', example: 30, others: [50, 15] },
      {
        name: 'price-without-insurance',
        example: { amount: 75, currency: 'EUR' },
        others: [
          { amount: 120, currency: 'EUR' },
          { amount: 40, currency: 'EUR' },
        ],
      },
      {
        name: 'insurance',
        example: 'Public and private',
        others: ['Private only', 'You pay yourself'],
      },
      { name: 'new-patients', example: true, others: [false] },
      {
        name: 'languages',
        example: ['en', 'de'],
        others: [['en'], ['es', 'en']],
      },
      { name: 'by-video', example: true, others: [false] },
      { name: 'step-free', example: true, others: [false] },
      { name: 'home-visits', example: false, others: [true] },
      { name: 'years-of-practice', example: 18, others: [6, 30] },
      {
        name: 'specialities',
        example: [
          'Knees after a fall',
          'Shoulders that freeze',
          'Backs of people who sit',
          'After an operation',
          'Runners',
        ],
      },
      {
        name: 'free-appointments',
        example: [
          '2026-03-13 | 08:20; 11:40',
          '2026-03-16 | 09:00; 14:30; 17:10',
          '2026-03-18 | 12:00',
        ],
      },
      {
        name: 'insurances',
        example: [
          'Harbour Mutual | Pays all of it.',
          'Union Health | Pays all of it, with a letter from your doctor.',
          'Alder Private | Pays, and you get the bill first.',
        ],
      },
      {
        name: 'practice',
        example: [
          'Lift',
          'Toilet for wheelchairs',
          'A corner for children',
          'Two parking spaces at the door',
          'X-ray in the same house',
        ],
      },
      {
        name: 'patient-advice',
        example: [
          'What to bring | Your insurance card, older pictures and a list of what you take.',
          'What to wear | Something you can move in. Shorts are perfect.',
          'Before | Eat normally. Come five minutes early, not twenty.',
          'After | Drive home yourself only if nothing hurts.',
          'If it gets worse | Call. At night, 112 is the right number, not our answering machine.',
        ],
      },
    ],
    fitness: [
      {
        name: 'kind',
        example: 'Gym',
        others: ['Studio', 'Personal training', 'Equipment', 'Online course'],
      },
      {
        name: 'sport',
        example: 'Strength',
        others: ['Yoga', 'Boxing', 'Spinning', 'Dance', 'Climbing'],
      },
      { name: 'open-from', example: '06:00', others: ['08:00'] },
      { name: 'open-until', example: '23:00', others: ['21:00'] },
      { name: 'area', example: 1200, others: [140] },
      { name: 'shortest-contract', example: 1, others: [12, 0] },
      { name: 'group-size', example: 14, others: [8, 25] },
      { name: 'showers', example: true, others: [false] },
      { name: 'sauna', example: true, others: [false] },
      { name: 'childcare', example: false, others: [true] },
      { name: 'trial-class-free', example: true, others: [false] },
      {
        name: 'level',
        example: 'Everybody',
        others: ['Beginners', 'Trained people'],
      },
      {
        name: 'class-times',
        example: [
          '2026-03-10 | 07:00; 12:15; 18:30',
          '2026-03-11 | 07:00; 19:00',
          '2026-03-12 | 12:15; 18:30; 20:00',
          '2026-03-14 | 09:30; 11:00',
        ],
      },
      {
        name: 'trainer',
        example: [
          'Robin Tarn | Strength, and backs that hurt | Was a nurse before. Corrects your knees before you notice them, and never shouts.',
        ],
      },
      {
        name: 'memberships',
        example: [
          'Mornings | 24 | You are up before the others. | Until 3 p.m.; All machines; Stop every month',
          'All day | 39 | You decide in the evening. | Any time; All machines; Two classes a week',
          'Everything | 59 | You nearly live here. | Any time; All classes; Sauna; A plan every eight weeks',
        ],
      },
      {
        name: 'training-equipment',
        example: [
          'Six racks',
          'Dumbbells up to 50 kg',
          '14 rowing machines',
          'Climbing wall',
          'Mats and rollers',
          'A sledge to push',
        ],
      },
    ],
    weddings: [
      {
        name: 'kind',
        example: 'Venue',
        others: [
          'Dress',
          'Photographer',
          'Catering',
          'Rings',
          'Flowers',
          'Music',
        ],
      },
      {
        name: 'style',
        example: 'Classic',
        others: ['Boho', 'Country', 'Modern', 'By the sea'],
      },
      { name: 'guests-up-to', example: 120, others: [40, 300] },
      {
        name: 'price-for-a-guest',
        example: { amount: 95, currency: 'EUR' },
        others: [
          { amount: 60, currency: 'EUR' },
          { amount: 180, currency: 'EUR' },
        ],
      },
      {
        name: 'free-on-saturdays',
        example: 'A few left',
        others: ['Many', 'None this year'],
      },
      { name: 'booked-ahead', example: 12, others: [4, 18] },
      { name: 'overnight-stays', example: 24, others: [0, 80] },
      { name: 'outside-possible', example: true, others: [false] },
      { name: 'music-until', example: '03:00', others: ['23:00'] },
      { name: 'own-caterer-allowed', example: false, others: [true] },
      { name: 'deposit', example: 30, others: [20] },
      {
        name: 'mood-board',
        example: [
          'drawn:plate:20:0 | A long table under the trees',
          'drawn:plant:110:0 | Eucalyptus and peach roses',
          'drawn:ring:45:0 | Rings on a book of poems',
          'drawn:landscape:200:0 | The last light over the bay',
        ],
      },
      {
        name: 'free-days',
        example: [
          'Saturday 13 June | The last Saturday in June.',
          'Friday 26 June | 15 % less than on a Saturday.',
          'Saturday 5 September | Free, and usually still warm.',
          'Saturday 10 October | Free.',
        ],
      },
    ],
    'equipment-hire': [
      {
        name: 'machine',
        example: 'Mini digger',
        others: ['Lift', 'Generator', 'Van', 'Tent', 'Sound system', 'Drill'],
      },
      {
        name: 'price-for-a-day',
        example: { amount: 95, currency: 'EUR' },
        others: [
          { amount: 24, currency: 'EUR' },
          { amount: 380, currency: 'EUR' },
        ],
      },
      {
        name: 'price-for-a-week',
        example: { amount: 420, currency: 'EUR' },
        others: [
          { amount: 90, currency: 'EUR' },
          { amount: 1650, currency: 'EUR' },
        ],
      },
      {
        name: 'deposit',
        example: { amount: 300, currency: 'EUR' },
        others: [
          { amount: 50, currency: 'EUR' },
          { amount: 1500, currency: 'EUR' },
        ],
      },
      {
        name: 'weight',
        example: { value: 1.8, unit: 't' },
        others: [
          { value: 32, unit: 'kg' },
          { value: 7.5, unit: 't' },
        ],
      },
      {
        name: 'runs-on',
        example: 'Diesel',
        others: ['Mains', 'Battery', 'Petrol'],
      },
      {
        name: 'licence-needed',
        example: 'None',
        others: ['Car', 'Truck', 'Operator’s licence'],
      },
      { name: 'handed-over', example: 'Pick it up', others: ['We bring it'] },
      { name: 'hired-at-least', example: 1, others: [3] },
      { name: 'reaches', example: 2.4, others: [12] },
      { name: 'checked-on', example: '2026-02-18', others: ['2026-01-20'] },
      { name: 'insured', example: true, others: [false] },
      {
        name: 'hired-days',
        example: [
          '2026-03-12 | 2026-03-14',
          '2026-03-23 | 2026-03-27',
          '2026-04-07 | 2026-04-08',
        ],
      },
      {
        name: 'damage-covers',
        example: [
          'None | 0 | You have your own insurance. | You pay all of it, up to its worth',
          'Usual | 9 | You have done this before. | You pay the first 500; Theft from a locked place',
          'All of it | 19 | It is your first digger. | You pay nothing; Theft; Tyres and glass',
        ],
      },
      {
        name: 'pickup-checklist',
        example: [
          'Take photos from all four sides | With the hour meter on one of them',
          'Oil and fuel | It has to come back as full as it leaves',
          'Start it once | And stop it. Where is the red button?',
          'Straps on the trailer | Four, not two',
          'Papers | They stay in the box behind the seat',
        ],
      },
      {
        name: 'operators',
        example: [
          'You do | We show you for half an hour, that is free',
          'We do | An operator for 48 an hour, at least four hours',
          'We start, you go on | Two hours together, then it is yours',
        ],
      },
    ],
    wholesale: [
      {
        name: 'product-group',
        example: 'Food',
        others: [
          'Textiles',
          'Packaging',
          'Household',
          'Electronics',
          'Cosmetics',
        ],
      },
      { name: 'smallest-order', example: 200, others: [24, 5000] },
      {
        name: 'sold-in',
        example: 'Boxes',
        others: ['Pallets', 'Pieces', 'Rolls'],
      },
      { name: 'pieces-in-a-box', example: 24, others: [12, 500] },
      { name: 'boxes-on-a-pallet', example: 60, others: [40] },
      { name: 'ready-in', example: 14, others: [3, 45] },
      {
        name: 'price-from-a-hundred',
        example: { amount: 3.6, currency: 'EUR' },
        others: [
          { amount: 0.4, currency: 'EUR' },
          { amount: 18, currency: 'EUR' },
        ],
      },
      { name: 'own-label-possible', example: true, others: [false] },
      { name: 'comes-from', example: 'ES', others: ['DE', 'PT'] },
      { name: 'best-before-from-delivery', example: 9, others: [24] },
      { name: 'in-stock', example: 18000, others: [640] },
      {
        name: 'terms',
        example: '30 days',
        others: ['In advance', 'On delivery'],
      },
      { name: 'pieces-together', example: 140 },
      {
        name: 'lead-times',
        example: [
          'Day 1 | Confirmed | You get a price and a date in writing.',
          'Day 3 | Produced | Or taken from the shelf, up to 500 pieces.',
          'Day 11 | Checked | One in fifty is opened.',
          'Day 12 | Loaded | You get the number of the truck.',
          'Day 14 | At your ramp | Between seven and noon.',
        ],
      },
      {
        name: 'trade-terms',
        example: [
          'Payment | 30 days after the bill. 2 % less within ten days.',
          'Freight | We pay it from 800 on, inside the country.',
          'Risk on the way | Ours until it stands on your ramp.',
          'Faults | Tell us within eight days. We send new ones first and ask later.',
          'Returns | Unopened boxes within 30 days, you pay the way.',
        ],
      },
    ],
    industrial: [
      {
        name: 'kind',
        example: 'Pump',
        others: [
          'Motor',
          'Conveyor',
          'Milling machine',
          'Compressor',
          'Bearing',
          'Robot arm',
        ],
      },
      { name: 'maker', example: 'Orrin Works', others: ['Lumenary Drives'] },
      { name: 'made-in', example: 2019, others: [2004, 2025] },
      { name: 'power', example: 5.5, others: [0.4, 75] },
      { name: 'voltage', example: 400, others: [230, 24] },
      { name: 'hours-run', example: 8200, others: [0, 31000] },
      {
        name: 'weight',
        example: { value: 184, unit: 'kg' },
        others: [
          { value: 2.1, unit: 'kg' },
          { value: 3.4, unit: 't' },
        ],
      },
      { name: 'protection-class', example: 'IP55', others: ['IP20', 'IP67'] },
      { name: 'working-pressure', example: 10, others: [6, 160] },
      { name: 'comes-with-manual', example: true, others: [false] },
      { name: 'still-connected', example: true, others: [false] },
      { name: 'needs-a-crane', example: true, others: [false] },
      {
        name: 'machine-points',
        example: [
          'Inlet | 16 | 58 | DN 50, flange with four holes',
          'Outlet | 52 | 16 | DN 40, turns by 90 degrees',
          'Motor | 78 | 52 | 5.5 kW, 1,450 turns a minute',
          'Feet | 46 | 88 | Four holes of 14 mm, 320 × 210 mm apart',
        ],
      },
      {
        name: 'machine-certificates',
        example: [
          'Safe to run in the EU | Declaration of the maker, with the file behind it | Orrin Works | 2019-05-02',
          'Pressure test | 15 bar for an hour, without a drop | Test Office Eastmere | 2025-10-21',
          'Electrical safety | Checked while running and standing still | Workshop Harlow | 2026-01-15',
        ],
      },
      {
        name: 'spare-parts',
        example: [
          'Seal kit | OW-1180 | 48 | yes',
          'Bearing, motor side | OW-6306 | 22.5 | yes',
          'Impeller | OW-2044 | 310 | no',
        ],
      },
      {
        name: 'maintenance-plan',
        example: [
          'January | 1 | Listen to the bearings',
          'February | 0 | Nothing to do',
          'March | 2 | Grease, 12 g on each side',
          'April | 1 | Look for drops below the seal',
          'May | 0 | Nothing to do',
          'June | 2 | Grease, tighten the feet',
          'July | 3 | Factory holiday: new seals, new oil',
          'August | 1 | Listen after the first week',
          'September | 2 | Grease, 12 g on each side',
          'October | 0 | Nothing to do',
          'November | 1 | Measure the current',
          'December | 2 | Grease, and write down the hours',
        ],
      },
      {
        name: 'data-sheet',
        example: [
          'Flow | 24 m³ an hour',
          'Height it pumps to | 38 m',
          'Speed | 1,450 turns a minute',
          'Liquids | Water and oil up to 90 °C, no acids',
          'Loudness | 68 dB at one metre',
          'Number | OW-24-38-0117',
        ],
      },
    ],
    energy: [
      {
        name: 'kind',
        example: 'Solar system',
        others: [
          'Heat pump',
          'Battery',
          'Electricity contract',
          'Charging box',
          'Gas contract',
        ],
      },
      { name: 'power', example: 9.8, others: [5, 11] },
      { name: 'makes-a-year', example: 9400, others: [0, 4800] },
      {
        name: 'price-for-a-kwh',
        example: { amount: 0.31, currency: 'EUR' },
        others: [
          { amount: 0.27, currency: 'EUR' },
          { amount: 0.38, currency: 'EUR' },
        ],
      },
      { name: 'guarantee', example: 25, others: [10, 2] },
      { name: 'installed-within', example: 8, others: [2, 16] },
      { name: 'contract-runs', example: 12, others: [24, 1] },
      { name: 'from-the-sun-and-wind', example: 100, others: [62] },
      { name: 'area-needed', example: 48, others: [1] },
      { name: 'loudness', example: 38, others: [52] },
      { name: 'subsidised', example: true, others: [false] },
      { name: 'price-stays-the-same-for', example: 24, others: [12] },
      {
        name: 'tariffs',
        example: [
          'Always the same | 68 | You like to know what comes. | Price fixed for 24 months; All of it from wind and sun',
          'By the hour | 59 | You can wash at noon. | Price changes every hour; Needs a smart meter; Leave every month',
          'With a car | 82 | Something is parked in front of the house. | Half price from midnight to five; Charging box included',
        ],
      },
      {
        name: 'survey-times',
        example: [
          '2026-03-17 | 09:00; 13:00',
          '2026-03-18 | 11:00',
          '2026-03-24 | 09:00; 11:00; 15:00',
        ],
      },
      {
        name: 'payback',
        example: [
          'Year 2 | 2900',
          'Year 4 | 5900',
          'Year 6 | 9000',
          'Year 8 | 12200',
          'Year 10 | 15500',
          'Year 12 | 18900',
        ],
      },
    ],
    charity: [
      {
        name: 'cause',
        example: 'Children',
        others: [
          'Animals',
          'Nature',
          'Sea rescue',
          'Health',
          'Neighbourhood',
          'Culture',
        ],
      },
      {
        name: 'helps-in',
        example: 'Port Alder',
        others: ['Hollowdale and around'],
      },
      {
        name: 'goal',
        example: { amount: 12000, currency: 'EUR' },
        others: [
          { amount: 900, currency: 'EUR' },
          { amount: 250000, currency: 'EUR' },
        ],
      },
      {
        name: 'reached-so-far',
        example: { amount: 7850, currency: 'EUR' },
        others: [
          { amount: 120, currency: 'EUR' },
          { amount: 96000, currency: 'EUR' },
        ],
      },
      { name: 'runs-until', example: '2026-05-31', others: ['2026-12-31'] },
      { name: 'goes-into-the-project', example: 91, others: [84, 97] },
      { name: 'meals-made-possible', example: 18400, others: [600] },
      { name: 'founded-in', example: 1998, others: [2016] },
      { name: 'volunteers', example: 140, others: [12] },
      { name: 'donations-are-tax-free', example: true, others: [false] },
      {
        name: 'report-every',
        example: 'Three months',
        others: ['Year', 'Month'],
      },
      {
        name: 'donation-amounts',
        example: [
          '10 | Breakfast for a child, for two weeks',
          '25 | A pair of winter boots',
          '60 | An afternoon with a doctor',
          '150 | The heating of the house for a week',
        ],
      },
      { name: 'meals-the-year-before', example: 12700 },
      {
        name: 'donors',
        example: [
          'Class 4b | 86.4 | We sold cake',
          'Somebody | 500 | —',
          'The Ferry Quay choir | 212 | One euro for every wrong note',
        ],
      },
    ],
    gifts: [
      {
        name: 'for',
        example: 'Everybody',
        others: ['Her', 'Him', 'Children', 'Parents', 'Colleagues'],
      },
      {
        name: 'occasion',
        example: ['Birthday', 'Thank you'],
        others: [['Wedding', 'New home']],
      },
      { name: 'wrapped', example: true, others: [false] },
      { name: 'card-included', example: true, others: [false] },
      { name: 'can-be-sent-directly', example: true, others: [false] },
      { name: 'arrives-in', example: 2, others: [1, 5] },
      { name: 'can-be-exchanged-for', example: 60, others: [30] },
      { name: 'keeps-for', example: 'Six weeks', others: ['Forever'] },
      { name: 'contains-alcohol', example: false, others: [true] },
      {
        name: 'weight',
        example: { value: 1.2, unit: 'kg' },
        others: [
          { value: 0.3, unit: 'kg' },
          { value: 4.5, unit: 'kg' },
        ],
      },
      {
        name: 'no-delivery',
        example: ['2026-03-15 | 2026-03-16', '2026-04-03 | 2026-04-06'],
      },
    ],
    'second-hand': [
      {
        name: 'condition',
        example: 'Good',
        others: ['New', 'Like new', 'Worn', 'For repair'],
      },
      { name: 'owned-for', example: 26, others: [4, 120] },
      {
        name: 'reason-for-selling',
        example: 'Not used',
        others: ['Too small', 'Moving', 'Got a new one'],
      },
      {
        name: 'original-price',
        example: { amount: 180, currency: 'EUR' },
        others: [
          { amount: 45, currency: 'EUR' },
          { amount: 1200, currency: 'EUR' },
        ],
      },
      {
        name: 'flaws',
        example: 'Small marks',
        others: ['None', 'One repair', 'Something is missing'],
      },
      { name: 'smoke-free-home', example: true, others: [false] },
      { name: 'pets-at-home', example: false, others: [true] },
      { name: 'washed-or-cleaned', example: true, others: [false] },
      { name: 'bill-is-there', example: true, others: [false] },
      { name: 'carbon-saved', example: 32, others: [4, 210] },
      { name: 'pick-up-only', example: false, others: [true] },
      {
        name: 'wear-pictures',
        example: [
          'drawn:shirt:28:1 | A pulled thread on the left cuff',
          'drawn:shirt:28:2 | A button that was sewn on again',
        ],
      },
      {
        name: 'why-it-goes',
        example: [
          'It hangs in the wardrobe | Two years | “Bought for one winter in the mountains, and then I moved to the sea. It deserves somebody who freezes.”',
        ],
      },
      { name: 'carbon-of-a-parcel', example: 2 },
    ],
    businesses: [
      {
        name: 'kind',
        example: 'Café',
        others: [
          'Shop',
          'Workshop',
          'Online shop',
          'Practice',
          'Hotel',
          'Agency',
        ],
      },
      { name: 'founded-in', example: 2008, others: [1964, 2021] },
      {
        name: 'turnover-a-year',
        example: { amount: 480000, currency: 'EUR' },
        others: [
          { amount: 95000, currency: 'EUR' },
          { amount: 3200000, currency: 'EUR' },
        ],
      },
      {
        name: 'profit-a-year',
        example: { amount: 72000, currency: 'EUR' },
        others: [
          { amount: 18000, currency: 'EUR' },
          { amount: 410000, currency: 'EUR' },
        ],
      },
      { name: 'people', example: 9, others: [1, 48] },
      {
        name: 'rent-a-month',
        example: { amount: 3200, currency: 'EUR' },
        others: [
          { amount: 0, currency: 'EUR' },
          { amount: 14000, currency: 'EUR' },
        ],
      },
      {
        name: 'contract-for-the-rooms-until',
        example: '2031-12-31',
        others: ['2028-06-30'],
      },
      {
        name: 'reason',
        example: 'Retiring',
        others: ['Something new', 'Too much work', 'Family'],
      },
      { name: 'stock-included', example: true, others: [false] },
      { name: 'owner-stays-for', example: 6, others: [0, 12] },
      { name: 'regular-customers', example: 1200, others: [40] },
      {
        name: 'turnover-by-year',
        example: [
          '2021 | 312000',
          '2022 | 398000',
          '2023 | 431000',
          '2024 | 455000',
          '2025 | 480000',
        ],
      },
      {
        name: 'staff',
        example: [
          'Kitchen | 4',
          'Service | 3',
          'Baking at night | 1',
          'Books and orders | 1',
        ],
      },
      {
        name: 'transition-plan',
        example: [
          'Month 1 | Look at everything | Books, contracts, the oven. With your adviser.',
          'Month 2 | Sign | At the notary. The price goes to an account nobody touches.',
          'Month 3 | Side by side | You work together, and get to know everybody.',
          'Month 4 | The keys | You decide from now on.',
          'Until month 9 | On the phone | The owner answers whatever you ask.',
        ],
      },
    ],
    websites: [
      {
        name: 'kind',
        example: 'Shop',
        others: ['Blog', 'App', 'Community', 'Service', 'Only the name'],
      },
      { name: 'online-since', example: 2017, others: [2022, 2010] },
      {
        name: 'profit-a-month',
        example: { amount: 2400, currency: 'EUR' },
        others: [
          { amount: 350, currency: 'EUR' },
          { amount: 11800, currency: 'EUR' },
        ],
      },
      {
        name: 'income-a-month',
        example: { amount: 4100, currency: 'EUR' },
        others: [
          { amount: 520, currency: 'EUR' },
          { amount: 23500, currency: 'EUR' },
        ],
      },
      { name: 'visitors-a-month', example: 48200, others: [6100, 310000] },
      {
        name: 'costs-a-month',
        example: { amount: 310, currency: 'EUR' },
        others: [
          { amount: 45, currency: 'EUR' },
          { amount: 5400, currency: 'EUR' },
        ],
      },
      { name: 'hours-of-work-a-week', example: 6, others: [2, 35] },
      { name: 'newsletter-readers', example: 8900, others: [0, 41000] },
      {
        name: 'name-ends-with',
        example: '.com',
        others: ['.shop', '.app', '.org'],
      },
      { name: 'staff', example: 0, others: [1, 4] },
      { name: 'stock-included', example: true, others: [false] },
      {
        name: 'traffic',
        example: [
          'September | 39800',
          'October | 41200',
          'November | 58900',
          'December | 63400',
          'January | 45100',
          'February | 48200',
        ],
      },
      {
        name: 'monthly-income',
        example: [
          'September | 3600',
          'October | 3900',
          'November | 6200',
          'December | 7100',
          'January | 3800',
          'February | 4100',
        ],
      },
      {
        name: 'keywords',
        example: [
          'wool socks for hiking | 6400',
          'darning a hole | 5100',
          'how to wash wool | 3900',
          'gift for knitters | 1200',
        ],
      },
      {
        name: 'technology',
        example: [
          'Open source shop system',
          'Hosted in the EU',
          'Newsletter tool',
          'Payment by card and invoice',
          'No code of its own',
        ],
      },
    ],
    'digital-files': [
      {
        name: 'kind',
        example: 'Photo',
        others: ['Drawing', 'Font', 'Template', 'Sound', '3D model', 'Video'],
      },
      { name: 'file-size', example: '48 MB', others: ['2.1 GB', '340 KB'] },
      { name: 'resolution', example: '6000 × 4000', others: ['Vector', '4K'] },
      {
        name: 'licence',
        example: 'For one project',
        others: ['Private', 'For everything', 'Editorial only'],
      },
      {
        name: 'opens-with',
        example: 'Any drawing program',
        others: ['Any office program'],
      },
      { name: 'downloads-allowed', example: 5, others: [3, 10] },
      { name: 'version', example: '1.4', others: ['2.0'] },
      { name: 'changed-on', example: '2026-01-20', others: ['2025-06-11'] },
      { name: 'free-updates', example: true, others: [false] },
      { name: 'made-with-help-of-ai', example: false, others: [true] },
      { name: 'layers', example: true, others: [false] },
      {
        name: 'file-formats',
        example: [
          'SVG',
          'PDF, ready to print',
          'PNG without background',
          'PSD with layers',
          'EPS',
        ],
      },
      {
        name: 'previews',
        example: [
          'drawn:frame:200:0 | The poster, portrait, with a watermark',
          'drawn:frame:200:1 | The same poster, landscape',
          'drawn:screen:260:0 | All 24 icons on one sheet',
        ],
      },
      {
        name: 'file-versions',
        example: [
          '2026-01-20 | 1.4 | Twelve more icons',
          '2025-09-02 | 1.3 | Lines are a little thicker, for small sizes',
          '2025-03-15 | 1.0 | The first one',
        ],
      },
    ],
    instruments: [
      {
        name: 'kind',
        example: 'Guitar',
        others: [
          'Piano',
          'Violin',
          'Saxophone',
          'Drums',
          'Synthesizer',
          'Flute',
        ],
      },
      { name: 'made-in', example: 2004, others: [1978, 2020] },
      {
        name: 'maker',
        example: 'Harbour Strings',
        others: ['Orrin', 'Built by a luthier in Lindenau'],
      },
      {
        name: 'level',
        example: 'Some practice',
        others: ['Beginner', 'Concert'],
      },
      {
        name: 'body',
        example: 'Spruce and rosewood',
        others: ['Mahogany', 'Maple', 'Brass', 'Plastic'],
      },
      {
        name: 'size',
        example: 'Full size',
        others: ['Three quarters', 'Half'],
      },
      { name: 'left-handed', example: false, others: [true] },
      { name: 'last-set-up', example: '2025-10-02', others: ['2023-05-20'] },
      { name: 'case-included', example: true, others: [false] },
      {
        name: 'repairs',
        example: 'None',
        others: ['A crack in the top, repaired in 2016'],
      },
      { name: 'tuned-to', example: '440 Hz', others: ['442 Hz'] },
      { name: 'serial-number', example: 'HS-040917', others: ['OR-78221'] },
      {
        name: 'sound-samples',
        example: [
          'Played with fingers | /demo/sample.wav | 0:48',
          'Played with a pick | /demo/sample.wav | 0:36',
          'Every open string | /demo/sample.wav | 0:15',
        ],
      },
      {
        name: 'playability',
        example: [
          'Neck | 90 | Slim, and rounded at the edges',
          'Strings press down easily | 80 | Low, without buzzing',
          'Stays in tune | 85 | A quarter tone after an evening',
          'Loud enough for a group | 60 | Use a microphone with drums',
        ],
      },
      {
        name: 'serials',
        example: [
          'HS-040917 | Built on 17 September 2004 in the Eastmere workshop.',
          'HS-04 | Every number that starts like this is from 2004.',
        ],
      },
      {
        name: 'set-up',
        example: [
          'Action at the 12th fret | 2.2 mm low, 1.7 mm high',
          'Strings | 12 to 53, bronze, new',
          'Scale | 648 mm',
          'Neck relief | 0.2 mm',
          'Nut | 44 mm, bone',
          'Frets | 80 % left',
        ],
      },
    ],
    sports: [
      {
        name: 'sport',
        example: 'Football',
        others: [
          'Tennis',
          'Running',
          'Swimming',
          'Basketball',
          'Skiing',
          'Badminton',
        ],
      },
      { name: 'size', example: 'M', others: ['S', 'L', 'XL', '5', '42'] },
      {
        name: 'level',
        example: 'Club player',
        others: ['Beginner', 'Plays every week', 'Competition'],
      },
      {
        name: 'made-of',
        example: 'Recycled polyester',
        others: ['Carbon', 'Leather'],
      },
      { name: 'colour', example: 'Blue', others: ['White', 'Orange'] },
      {
        name: 'weight',
        example: { value: 300, unit: 'g' },
        others: [
          { value: 1.4, unit: 'kg' },
          { value: 430, unit: 'g' },
        ],
      },
      { name: 'made-for', example: ['Hall', 'Clay'], others: [['Grass']] },
      {
        name: 'age-group',
        example: { from: 18 },
        others: [
          { from: 4, to: 12 },
          { from: 13, to: 17 },
        ],
      },
      { name: 'can-be-printed', example: true, others: [false] },
      { name: 'condition', example: 'New', others: ['Hardly used', 'Used'] },
      {
        name: 'price-for-ten',
        example: { amount: 22, currency: 'EUR' },
        others: [{ amount: 14, currency: 'EUR' }],
      },
      {
        name: 'sport-sizes',
        example: [
          'S | 86 to 92 | 72 to 78 | 165 to 172',
          'M | 93 to 100 | 79 to 86 | 173 to 180',
          'L | 101 to 108 | 87 to 94 | 181 to 187',
          'XL | 109 to 117 | 95 to 103 | 188 to 194',
        ],
      },
      {
        name: 'weather-rating',
        example: [
          'Heat | 90 | Dries before you do',
          'Wind | 60 | Fine with something thin below',
          'Rain | 35 | Keeps off a shower, not a match',
          'Frost | 20 | Only for warming up',
        ],
      },
      {
        name: 'grounds',
        example: ['Clay', 'Hard court', 'Hall', 'Artificial grass'],
      },
    ],
    outdoor: [
      {
        name: 'kind',
        example: 'Tent',
        others: [
          'Sleeping bag',
          'Backpack',
          'Stove',
          'Jacket',
          'Boots',
          'Climbing gear',
        ],
      },
      {
        name: 'weight',
        example: { value: 1.9, unit: 'kg' },
        others: [
          { value: 780, unit: 'g' },
          { value: 14, unit: 'kg' },
        ],
      },
      {
        name: 'packed-size',
        example: { width: 45, height: 16, depth: 16, unit: 'cm' },
        others: [{ width: 30, height: 20, depth: 20, unit: 'cm' }],
      },
      { name: 'sleeps', example: 2, others: [1, 5] },
      { name: 'holds-rain-of', example: 3000, others: [10000] },
      { name: 'warm-down-to', example: -4, others: [5, -18] },
      { name: 'room', example: 45, others: [28, 65] },
      {
        name: 'made-of',
        example: 'Nylon with a silicone coat',
        others: ['Down of ducks'],
      },
      { name: 'set-up-in', example: 6, others: [2, 20] },
      { name: 'colour', example: 'Moss', others: ['Orange', 'Sand'] },
      {
        name: 'repaired',
        example: 'Never',
        others: ['One patch', 'Zip replaced'],
      },
      { name: 'nights-outside', example: 12, others: [0, 60] },
      {
        name: 'packing-list',
        example: [
          'Pegs, and two spare ones | One always stays in the ground',
          'Head torch | With a second battery',
          'Water for a day | Or a filter',
          'Something warm for the night | Even in July',
          'Plasters | Before you feel the blister',
          'Paper map | It never runs out of power',
        ],
      },
      {
        name: 'weights',
        example: [
          'Outer tent | 720',
          'Inner tent | 510',
          'Poles | 390',
          'Pegs and lines | 180',
          'Bag | 100',
        ],
      },
      {
        name: 'good-months',
        example: [
          'January | 0 | Too much snow for the poles',
          'February | 0 | Too much snow for the poles',
          'March | 1 | Nights below zero',
          'April | 2 | Rain is no problem',
          'May | 3 | Cool nights, dry inside',
          'June | 3 | Leave the outer tent open',
          'July | 3 | Two doors, a little wind',
          'August | 3 | Holds a thunderstorm',
          'September | 3 | The best month',
          'October | 2 | Storms: use all the lines',
          'November | 1 | Damp in the morning',
          'December | 0 | Stay in a hut',
        ],
      },
      {
        name: 'outside-sizes',
        example: ['Set up | 230 | 115', 'Packed | 45 | 16'],
      },
    ],
    crafts: [
      {
        name: 'kind',
        example: 'Yarn',
        others: ['Fabric', 'Beads', 'Paint', 'Paper', 'Tools', 'Pattern'],
      },
      {
        name: 'made-of',
        example: [{ name: 'Merino', share: 100 }],
        others: [
          [
            { name: 'Cotton', share: 80 },
            { name: 'Linen', share: 20 },
          ],
        ],
      },
      { name: 'colour', example: 'Moss', others: ['Rust', 'Natural'] },
      {
        name: 'contents',
        example: '100 g, 220 m',
        others: ['1 m × 1.4 m', '250 pieces'],
      },
      {
        name: 'difficulty',
        example: 'Easy',
        others: ['Beginner', 'Some practice', 'Hard'],
      },
      { name: 'needle-size', example: 4, others: [3, 6] },
      { name: 'stitches-on-10-cm', example: 22, others: [28, 14] },
      { name: 'dye-lot', example: '4107', others: ['88-B'] },
      { name: 'metres-in-one', example: 220, others: [100, 400] },
      { name: 'washed-at', example: 30, others: [40] },
      {
        name: 'made-of-it',
        example: [
          'drawn:shirt:120:0 | A jumper with a round yoke, four balls',
          'drawn:shoe:120:0 | Thick socks for boots, one ball',
          'drawn:bag:120:0 | A net for the market, two balls',
        ],
      },
      {
        name: 'pattern-pages',
        example: [
          'drawn:frame:40:0 | The finished piece',
          'drawn:frame:40:1 | The chart, 24 stitches wide',
          'drawn:frame:40:2 | The first ten rows in words',
        ],
      },
      {
        name: 'similar-colours',
        example: [
          'Lichen, 4112 | A little greyer | yes',
          'Fern, 4130 | Brighter in the sun | yes',
          'Old Forest, 7-31 | Almost the same, but thinner | no',
        ],
      },
    ],
    flowers: [
      {
        name: 'kind',
        example: 'Bouquet',
        others: ['Single stems', 'Pot plant', 'Dried', 'Wreath'],
      },
      {
        name: 'flowers',
        example: ['Tulips', 'Ranunculus', 'Eucalyptus'],
        others: [['Roses'], ['Dried grasses']],
      },
      { name: 'colour', example: 'Peach', others: ['White', 'Deep red'] },
      { name: 'fresh-for', example: 7, others: [5, 90] },
      { name: 'height', example: 45, others: [30, 70] },
      { name: 'stems', example: 20, others: [12, 1] },
      {
        name: 'grown-in',
        example: 'Greenhouse in Lindenau',
        others: ['Fields near Saint Orla'],
      },
      { name: 'scent', example: 'Light', others: ['None', 'Strong'] },
      { name: 'safe-for-cats', example: false, others: [true] },
      { name: 'vase-included', example: false, others: [true] },
      { name: 'order-until', example: '14:00', others: ['11:00'] },
      {
        name: 'closed-days',
        example: ['2026-03-15 | 2026-03-15', '2026-03-22 | 2026-03-23'],
      },
      {
        name: 'bouquet-sizes',
        example: [
          'Small | 12 stems, for a bedside table',
          'Medium | 20 stems, for a dining table',
          'Large | 35 stems, for a hall or a stage',
        ],
      },
      {
        name: 'flower-care',
        example: [
          'Cut them | Two centimetres, at an angle, with a sharp knife.',
          'Take off low leaves | Nothing green below the water.',
          'Cold water | Tulips want a hand’s width, roses a full vase.',
          'Every other day | New water, and a new cut.',
          'At night | Somewhere cool. Never beside apples.',
        ],
      },
    ],
    'mobile-plans': [
      {
        name: 'kind',
        example: 'Contract',
        others: ['Prepaid', 'Data only', 'For children', 'For companies'],
      },
      { name: 'data', example: 20, others: [5, 100] },
      {
        name: 'price-a-month',
        example: { amount: 14.9, currency: 'EUR' },
        others: [
          { amount: 4.9, currency: 'EUR' },
          { amount: 39.9, currency: 'EUR' },
        ],
      },
      { name: 'speed', example: 150, others: [50, 500] },
      {
        name: 'minutes-and-texts',
        example: 'As many as you like',
        others: ['200 a month', 'None'],
      },
      { name: 'contract-runs', example: 1, others: [24, 12] },
      { name: 'connects-with', example: '5G', others: ['4G'] },
      { name: 'esim', example: true, others: [false] },
      {
        name: 'abroad',
        example: 'EU included',
        others: ['Whole world', 'Costs extra'],
      },
      { name: 'keep-your-number', example: true, others: [false] },
      {
        name: 'one-off-fee',
        example: { amount: 0, currency: 'EUR' },
        others: [
          { amount: 9.9, currency: 'EUR' },
          { amount: 39, currency: 'EUR' },
        ],
      },
      { name: 'slower-after-the-data', example: 64, others: [128] },
      {
        name: 'coverage',
        example: [
          'Westbrook | 5G everywhere, even in the underground.',
          'Lindenau | 5G outside, 4G in old houses.',
          'Port Alder | 4G, and 5G at the harbour.',
          'Hollowdale | 4G in the village. Nothing behind the mill.',
        ],
      },
      {
        name: 'plans-offered',
        example: [
          'A little | 7.9 | Messages, maps and the weather. | 5 GB; Calls and texts; Leave every month',
          'The usual | 14.9 | Music on the train, a film now and then. | 20 GB; Calls and texts; EU included; Leave every month',
          'Never think about it | 29.9 | The phone is your internet at home, too. | 100 GB; Calls and texts; EU included; A second card',
        ],
      },
      {
        name: 'roaming',
        example: [
          'In the EU | 0 | 0 | As at home, up to 14 GB',
          'Switzerland | 2.9 | 0.15 | Watch out near the border',
          'United States | 6 | 0.6 | A day pass costs 4.90',
          'On a ship | 19 | 2.5 | Better switch it off',
        ],
      },
    ],
    campers: [
      {
        name: 'first-registered',
        example: '2018-05-04',
        others: ['2012-06-22', '2022-04-11'],
      },
      { name: 'mileage', example: 61000, others: [128000, 19500] },
      {
        name: 'kind',
        example: 'Panel van',
        others: ['Semi-integrated', 'Alcove', 'Fully integrated', 'Caravan'],
      },
      { name: 'sleeps', example: 2, others: [4, 6] },
      { name: 'seats-with-belts', example: 4, others: [2, 5] },
      { name: 'length', example: 5.99, others: [6.9, 7.4] },
      { name: 'height', example: 2.65, others: [2.95, 3.1] },
      { name: 'gross-weight', example: 3500, others: [4250, 3300] },
      { name: 'payload-left', example: 420, others: [610, 280] },
      { name: 'fresh-water', example: 100, others: [120, 40] },
      { name: 'heating', example: 'Gas', others: ['Diesel', 'Electric'] },
      { name: 'battery-on-board', example: 190, others: [95, 300] },
      { name: 'solar-panels', example: 200, others: [0, 320] },
      { name: 'shower-and-toilet', example: true, others: [false] },
      {
        name: 'beds',
        example: [
          'Bed at the back | 74 | 46 | Across, 194 × 140 cm. The boot is below it.',
          'Dinette | 38 | 52 | Becomes a bed for a child, 160 × 80 cm.',
          'Pop-up roof | 48 | 18 | 200 × 120 cm, only up to 5 °C outside.',
        ],
      },
      {
        name: 'tanks',
        example: [
          'Fresh water | 100',
          'Waste water | 92',
          'Fuel | 90',
          'Gas | 48',
          'Toilet | 18',
        ],
      },
      {
        name: 'towed-by',
        example: [
          'Orrin Atlas | Up to 2,000 kg. It has 650 kg to spare.',
          'Kestrel Van | Up to 2,500 kg. Easy.',
          'Orrin Comet diesel | Up to 1,500 kg. Just enough, and only with a stabiliser.',
        ],
      },
      {
        name: 'limits',
        example: [
          'Height with roof box | 2.88 m | Most car parks end at 2.10 m',
          'Width with mirrors | 2.42 m | Left lanes at roadworks often allow 2.10 m',
          'Gross weight | 3,500 kg | A car licence is enough',
          'Empty weight | 3,080 kg | Leaves 420 kg for people, water and bags',
        ],
      },
    ],
    aircraft: [
      { name: 'built-in', example: 1998, others: [1979, 2014] },
      {
        name: 'kind',
        example: 'Single-engine',
        others: ['Twin-engine', 'Glider', 'Helicopter', 'Ultralight'],
      },
      { name: 'total-time', example: 3180, others: [6420, 410] },
      { name: 'engine-time-since-overhaul', example: 640, others: [1750, 410] },
      { name: 'seats', example: 4, others: [2, 6] },
      { name: 'useful-load', example: 390, others: [210, 620] },
      { name: 'cruise-speed', example: 122, others: [98, 174] },
      { name: 'range', example: 690, others: [380, 1100] },
      {
        name: 'fuel',
        example: 'Avgas',
        others: ['Jet fuel', 'Car petrol', 'None'],
      },
      {
        name: 'airworthiness-review-until',
        example: '2026-10-30',
        others: ['2026-06-12'],
      },
      { name: 'instrument-flight', example: true, others: [false] },
      { name: 'hangared', example: true, others: [false] },
      { name: 'damage-history', example: false, others: [true] },
      {
        name: 'maintenance-log',
        example: [
          '2025-11-14 | Yearly inspection, no findings | 3172 | Saint Orla Aero',
          '2025-05-03 | 50-hour check, oil and filter | 3125 | Saint Orla Aero',
          '2024-11-20 | New magnetos, both sides | 3081 | Ridge Aviation',
          '2022-08-09 | Propeller overhauled | 2904 | Ridge Aviation',
        ],
      },
      {
        name: 'avionics',
        example: [
          'Glass cockpit, two screens',
          'Two-axis autopilot',
          'Approach-capable GPS',
          'Mode S transponder',
          'Two radios, 8.33 kHz',
          'Engine monitor',
        ],
      },
      {
        name: 'inspection-months',
        example: [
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
      },
    ],
    'parking-and-storage': [
      {
        name: 'kind',
        example: 'Garage',
        others: ['Parking space', 'Storage room', 'Container', 'Hall'],
      },
      { name: 'length', example: 520, others: [300, 610] },
      { name: 'width', example: 275, others: [200, 245] },
      { name: 'height', example: 210, others: [240, 250] },
      { name: 'power-socket', example: true, others: [false] },
      { name: 'charging-station', example: false, others: [true] },
      { name: 'dry', example: true, others: [false] },
      { name: 'heated', example: false, others: [true] },
      { name: 'free-from', example: '2026-04-01', others: ['2026-03-15'] },
      { name: 'shortest-rental', example: 3, others: [1, 12] },
      {
        name: 'entrance',
        example: 'Remote control',
        others: ['Key', 'Code', 'Staffed'],
      },
      {
        name: 'access-hours',
        example: [
          'Monday to Friday | 05:30 to 23:00 | With your code at the gate',
          'Saturday | 07:00 to 23:00 | With your code at the gate',
          'Sunday and holidays | 08:00 to 20:00 | Ring the bell, somebody is there',
        ],
      },
      {
        name: 'holds',
        example: [
          'Small car | With 80 cm to spare on each side.',
          'Estate car | Yes, but fold in the mirrors.',
          'Motorcycle | Two of them, side by side.',
          'Furniture of a two-room flat | Stacked up to the ceiling.',
          'Bicycles | Up to nine.',
        ],
      },
      {
        name: 'security',
        example: [
          'Cameras at the entrance',
          'Own steel door',
          'Alarm to a control room',
          'Light all night',
          'Smoke detectors',
        ],
      },
      {
        name: 'clearances',
        example: ['Gate | 240 | 200', 'Inside | 275 | 210'],
      },
    ],
    'office-supplies': [
      {
        name: 'kind',
        example: 'Paper',
        others: ['Pens', 'Ink', 'Folders', 'Labels', 'Furniture'],
      },
      { name: 'article-number', example: 'OF-20118', others: ['OF-7741'] },
      { name: 'in-a-pack', example: 500, others: [12, 1] },
      {
        name: 'price-of-a-piece',
        example: { amount: 0.01, currency: 'EUR' },
        others: [
          { amount: 0.85, currency: 'EUR' },
          { amount: 24, currency: 'EUR' },
        ],
      },
      { name: 'format', example: 'A4', others: ['A5', 'A3', 'Letter'] },
      { name: 'colour', example: 'White', others: ['Blue', 'Black'] },
      { name: 'recycled', example: true, others: [false] },
      {
        name: 'fits-printers',
        example: 'Orrin LX 400 series',
        others: ['Any laser printer'],
      },
      { name: 'lasts-for', example: 2600, others: [0, 9000] },
      { name: 'delivered-in', example: 1, others: [3] },
      {
        name: 'pack-sizes',
        example: [
          'One pack | 500 sheets',
          'A box | 5 packs, 2,500 sheets',
          'Four boxes | A year for an office of ten',
          'A pallet | 200 packs, brought to your storage',
        ],
      },
      {
        name: 'printers',
        example: [
          'Orrin LX 410 | Fits. About 2,600 pages.',
          'Orrin LX 420 dn | Fits. About 2,600 pages.',
          'Kestrel Print 8 | Fits after the update of 2024.',
        ],
      },
    ],
    'party-and-costumes': [
      {
        name: 'kind',
        example: 'Costume',
        others: ['Decoration', 'Tableware', 'Games', 'Sound and light'],
      },
      {
        name: 'theme',
        example: 'Pirates',
        others: ['Space', 'The twenties', 'Jungle', 'Halloween', 'Unicorns'],
      },
      {
        name: 'size',
        example: 'M',
        others: ['S', 'L', 'XL', '104', '116', '128', '140'],
      },
      { name: 'for-how-many', example: 8, others: [1, 30] },
      { name: 'for-hire', example: true, others: [false] },
      {
        name: 'price-for-a-day',
        example: { amount: 18, currency: 'EUR' },
        others: [
          { amount: 5, currency: 'EUR' },
          { amount: 90, currency: 'EUR' },
        ],
      },
      { name: 'washed-after-every-party', example: true, others: [false] },
      { name: 'used-again', example: true, others: [false] },
      {
        name: 'includes',
        example: ['Coat', 'Hat', 'Belt'],
        others: [['Plates', 'Cups', 'Napkins']],
      },
      { name: 'needs-power', example: false, others: [true] },
    ],
    'medical-equipment': [
      {
        name: 'kind',
        example: 'Wheelchair',
        others: [
          'Bed',
          'Ultrasound',
          'Blood pressure monitor',
          'Hearing aid',
          'Lift',
          'Walker',
        ],
      },
      { name: 'maker', example: 'Orrin Medical', others: ['Fernhill'] },
      { name: 'made-in', example: 2023, others: [2016] },
      { name: 'carries-up-to', example: 130, others: [250, 100] },
      {
        name: 'weight',
        example: { value: 14.5, unit: 'kg' },
        others: [
          { value: 92, unit: 'kg' },
          { value: 280, unit: 'g' },
        ],
      },
      { name: 'width', example: 63, others: [90] },
      { name: 'risk-class', example: 'I', others: ['IIa', 'IIb', 'III'] },
      {
        name: 'last-inspection',
        example: '2026-01-20',
        others: ['2025-06-11'],
      },
      {
        name: 'cleaned',
        example: 'Disinfected',
        others: ['Cleaned', 'Sterile'],
      },
      {
        name: 'insurance-pays',
        example: 'With a prescription',
        others: ['Partly', 'No'],
      },
      { name: 'used-by-one-person-only', example: true, others: [false] },
      { name: 'instruction-included', example: true, others: [false] },
      {
        name: 'medical-certificates',
        example: [
          'Medical device, class I | May be used on people in the whole EU | Orrin Medical | 2023-03-01',
          'Safety inspection | Brakes, frame and battery. Next one in January 2028 | Test Office Eastmere | 2026-01-20',
        ],
      },
      {
        name: 'works-together',
        example: [
          'Stair lift Fernhill 200 | Fits, with the feet folded up.',
          'Car ramp up to 80 cm | Fits, 8 cm of air on both sides.',
          'Cushion 43 × 43 cm | Fits exactly.',
          'Table up to 70 cm | The arms go below it.',
        ],
      },
      {
        name: 'training-films',
        example: [
          'Fold and unfold | /demo/tour.mp4 | 1:20',
          'Over a kerb, alone | /demo/tour.mp4 | 2:45',
          'Check the brakes every week | /demo/tour.mp4 | 0:50',
        ],
      },
      {
        name: 'service-plans',
        example: [
          'Inspection | 49 | You change a tyre yourself. | The inspection the law asks for; A reminder',
          'Inspection and repair | 119 | It has to work every day. | The inspection; Repairs with parts; Within three days',
          'Never without | 189 | You can’t do a day without it. | The inspection; Repairs with parts; Another one within four hours',
        ],
      },
    ],
    performers: [
      {
        name: 'kind',
        example: 'Band',
        others: [
          'DJ',
          'Magician',
          'Speaker',
          'Dancer',
          'Clown',
          'Solo musician',
        ],
      },
      {
        name: 'plays-for',
        example: 'Weddings and parties',
        others: ['Companies', 'Children'],
      },
      { name: 'people-on-stage', example: 4, others: [1, 9] },
      { name: 'plays-for-how-long', example: 120, others: [45, 300] },
      {
        name: 'fee-from',
        example: { amount: 1400, currency: 'EUR' },
        others: [
          { amount: 350, currency: 'EUR' },
          { amount: 6000, currency: 'EUR' },
        ],
      },
      { name: 'lives-in', example: 'Westbrook', others: ['Rivermouth'] },
      { name: 'travels-up-to', example: 300, others: [50, 1000] },
      { name: 'languages', example: ['en', 'de'], others: [['es']] },
      { name: 'brings-own-sound', example: true, others: [false] },
      { name: 'room-needed-on-stage', example: '4 × 3 m', others: ['2 × 2 m'] },
      { name: 'shows-a-year', example: 60, others: [12, 140] },
      {
        name: 'cost-of-a-kilometre',
        example: { amount: 0.6, currency: 'EUR' },
        others: [{ amount: 0.45, currency: 'EUR' }],
      },
      {
        name: 'sample-set',
        example: [
          'First dance, slowly | /demo/sample.wav | 3:10',
          'Eleven at night | /demo/sample.wav | 4:25',
          'Last song | /demo/sample.wav | 2:58',
        ],
      },
      {
        name: 'booked-evenings',
        example: [
          '2026-03-13 | 2026-03-14',
          '2026-03-20 | 2026-03-21',
          '2026-04-04 | 2026-04-04',
        ],
      },
      {
        name: 'technical-needs',
        example: [
          'Two sockets of their own | Not the ones of the kitchen',
          'A stage of 4 × 3 m | Dry, and level',
          'Light from the front | Two lamps are enough',
          'A room to change | With a mirror and water',
          'Parking for a van | From four in the afternoon',
        ],
      },
      {
        name: 'repertoire',
        example: [
          'Soul of the sixties',
          'Swing for dinner',
          'Everything with a chorus',
          'Waltz, on request',
          'One song of your choice',
        ],
      },
    ],
    'care-services': [
      {
        name: 'kind',
        example: 'Care at home',
        others: [
          'Day care',
          'Company',
          'Night watch',
          'Childcare',
          'Care home',
        ],
      },
      {
        name: 'price-for-an-hour',
        example: { amount: 28, currency: 'EUR' },
        others: [
          { amount: 19, currency: 'EUR' },
          { amount: 46, currency: 'EUR' },
        ],
      },
      { name: 'hours-a-week', example: 12, others: [4, 40] },
      { name: 'paid-by-insurance', example: 'Partly', others: ['Fully', 'No'] },
      { name: 'languages', example: ['en', 'es'], others: [['de'], ['en']] },
      { name: 'level-of-care', example: ['2', '3'], others: [['4', '5']] },
      {
        name: 'same-person-comes',
        example: 'Always',
        others: ['Mostly', 'Changes'],
      },
      { name: 'at-night', example: true, others: [false] },
      { name: 'cooks', example: true, others: [false] },
      { name: 'drives', example: true, others: [false] },
      { name: 'comes-within', example: 15, others: [5, 40] },
      { name: 'experience', example: 11, others: [2, 25] },
      {
        name: 'carer',
        example: [
          'Pilar Ostrander | Care at home, and long walks | Eleven years with people who forget. Cooks what her grandmother cooked, plays cards for matches, and doesn’t let anybody win on purpose.',
        ],
      },
      {
        name: 'visits',
        example: [
          '2026-03-10 | 07:30; 12:00; 19:00',
          '2026-03-11 | 07:30; 19:00',
          '2026-03-12 | 07:30; 12:00; 19:00',
        ],
      },
      {
        name: 'care-qualifications',
        example: [
          'Trained nurse for the elderly | Three years, with an exam. May give medicine | School of Care, Lindenau | 2015-07-30',
          'Clean record | No entries, asked for again every two years | Town hall of Westbrook | 2025-11-04',
          'First aid | Practised on dolls, and once for real | Rescue Service Westbrook | 2025-09-18',
        ],
      },
    ],
    tutoring: [
      {
        name: 'subject',
        example: 'Maths',
        others: [
          'English',
          'Physics',
          'Chemistry',
          'Music',
          'Spanish',
          'Drawing',
        ],
      },
      {
        name: 'for-whom',
        example: 'Year 5 to 10',
        others: ['Primary school', 'Before the final exam', 'Adults'],
      },
      {
        name: 'price-for-an-hour',
        example: { amount: 32, currency: 'EUR' },
        others: [
          { amount: 18, currency: 'EUR' },
          { amount: 60, currency: 'EUR' },
        ],
      },
      { name: 'a-lesson-takes', example: 60, others: [45, 90] },
      {
        name: 'where',
        example: 'Online',
        others: ['At your place', 'At mine'],
      },
      { name: 'group-up-to', example: 1, others: [4, 8] },
      {
        name: 'language-of-the-lesson',
        example: ['en'],
        others: [['de'], ['es']],
      },
      { name: 'years-of-teaching', example: 7, others: [2, 30] },
      { name: 'first-lesson-free', example: true, others: [false] },
      { name: 'can-be-paid-by-the-school', example: false, others: [true] },
      { name: 'homework', example: 'A little', others: ['None', 'Every time'] },
      {
        name: 'subjects',
        example: [
          'Maths | The final exam | yes',
          'Physics | Year 10 | yes',
          'Learning how to learn | Everybody | no',
        ],
      },
      {
        name: 'tutor',
        example: [
          'Bram Calder | Maths, with cake | Failed maths once, and knows exactly where it gets lost. We start with what you can do, draw a lot, and stop when the hour is over.',
        ],
      },
      {
        name: 'free-lessons',
        example: [
          '2026-03-10 | 15:00; 16:15',
          '2026-03-12 | 15:00; 17:30; 18:45',
          '2026-03-14 | 10:00',
        ],
      },
      {
        name: 'exam-results',
        example: [
          'Two grades better | 9',
          'One grade better | 21',
          'The same grade | 6',
          'Stopped early | 3',
        ],
      },
      {
        name: 'teaching-material',
        example: [
          'drawn:frame:20:0 | Fractions, explained with a pizza',
          'drawn:book:200:0 | 40 exercises, from easy to nasty',
          'drawn:book:40:0 | The notebook every student gets',
        ],
      },
    ],
    'translation-and-writing': [
      {
        name: 'service',
        example: 'Translation',
        others: ['Proofreading', 'Writing', 'Interpreting', 'Subtitles'],
      },
      { name: 'from', example: ['en'], others: [['de'], ['es']] },
      { name: 'into', example: ['de'], others: [['en'], ['es']] },
      {
        name: 'price-for-a-word',
        example: { amount: 0.12, currency: 'EUR' },
        others: [
          { amount: 0.08, currency: 'EUR' },
          { amount: 0.22, currency: 'EUR' },
        ],
      },
      {
        name: 'smallest-order',
        example: { amount: 40, currency: 'EUR' },
        others: [
          { amount: 25, currency: 'EUR' },
          { amount: 90, currency: 'EUR' },
        ],
      },
      { name: 'words-a-day', example: 2200, others: [5000, 1200] },
      { name: 'sworn', example: true, others: [false] },
      { name: 'mother-tongue', example: ['de'], others: [['en'], ['es']] },
      {
        name: 'second-pair-of-eyes',
        example: 'Included',
        others: ['For a third more', 'No'],
      },
      {
        name: 'files',
        example: ['DOCX', 'PDF', 'HTML'],
        others: [['Subtitles']],
      },
      { name: 'years-doing-this', example: 12, others: [4] },
      {
        name: 'language-pairs',
        example: [
          'English to German',
          'Spanish to German',
          'German to English, with a colleague',
        ],
      },
      {
        name: 'sample-text',
        example: [
          'Before | “The product is distinguished by a high degree of quietness during its operation.”',
          'After | “You won’t hear it.”',
          'Why | Nobody says “distinguished by”. And the short one fits on a label.',
        ],
      },
      {
        name: 'turnaround',
        example: [
          'Today | You send the file | You get a price within two hours.',
          'Day 1 | First version | With questions, if a sentence can mean two things.',
          'Day 2 | A colleague reads it | Without having seen the original.',
          'Day 3 | You get it | In the same layout. Changes are free for two weeks.',
        ],
      },
      {
        name: 'specialist-fields',
        example: [
          'Contracts',
          'Medical devices',
          'Recipes',
          'Software texts',
          'Letters to an authority',
        ],
      },
    ],
  };
