/** Things with a plug or a battery. */
import { check, form } from '../families/asking.mjs';
import { builder, picker, plans } from '../families/choosing.mjs';
import { chart, match, ranking, scale } from '../families/numbers.mjs';
import { checklist, records, steps } from '../families/reading.mjs';
import { drawing, pictures, player, scene } from '../families/seeing.mjs';
import { action } from '../families/telling.mjs';
import { kit } from './kit.mjs';

export const DEVICES = {
  electronics: kit(
    `
Maker’s number* | text | LX-420; KV-88; TS-1100
Condition* | choice | Like new; New; Good; For repair
Bought on* | date | 2024-11-29; 2022-03-04; 2025-08-16
Warranty until* | date | 2026-11-29; 2027-08-16
Power use | number W | 65; 12; 1400
Plug | choice | Type F; Type G; Type C; USB-C
Repair score | number of 10 | 7.4; 4.1; 9
Energy class | choice | A; B; C; D; E; F; G
Bill is there | yes | yes; no
Reset and signed out | yes | yes; no
Weight | weight | 1.8 kg; 0.4 kg; 9.6 kg
`,
    (fact) => ({
      'compatibility-check': check({
        doc: 'Whether it works with what somebody has at home.',
        title: 'Does it work with yours?',
        ask: 'What do you want to connect?',
        attribute: { name: 'works-with', label: 'Works with' },
        columns: 'name:Device|note:How',
        rows: [
          'Television with HDMI | Directly, with the cable in the box.',
          'Older television with SCART | Only with an adapter.',
          'Phone | Over Bluetooth 5.2.',
          'Smart home hub | Shows up on its own once both are in the same network.',
        ],
        examples: ['television', 'phone', 'smart home'],
        fits: 'Yes, it works with “{answer}”.',
        fails: 'The seller doesn’t know about “{answer}”.',
      }),
      'in-the-box': checklist({
        doc: 'What is in the box, and what one has to buy.',
        title: 'In the box',
        attribute: { name: 'in-the-box', label: 'In the box' },
        columns: 'name:What|there:Here:yes|text:Note',
        rows: [
          'The device | yes | With a protective film',
          'Power adapter | yes | 65 W, original',
          'HDMI cable | yes | 1.5 m',
          'Remote control | yes | Batteries are inside',
          'Wall mount | no | Fits 200 × 200 mm',
        ],
        empty: 'The seller hasn’t said what is in the box',
      }),
      'trade-in': form({
        doc: 'What an old device is worth when somebody buys this one.',
        title: 'Give your old one in return',
        text: 'We name a price today, and take it off the new one. What we can’t sell again, we recycle.',
        fields: [
          'device:What is it?:text!',
          'state:Does it work?:choice!:Everything works/Something is broken/Doesn’t turn on',
          'age:Age in years:number',
        ],
        submit: 'Ask for a price',
        done: 'You get a price by e-mail within an hour',
      }),
      'setup-help': steps({
        doc: 'From the box to working.',
        title: 'Set it up',
        attribute: { name: 'setup', label: 'Setting it up' },
        rows: [
          'Charge it | An hour is enough for the start.',
          'Connect it | Put the cable into the port marked “In”.',
          'Pick your network | Have the password ready.',
          'Let it update | Ten minutes. Don’t unplug it.',
        ],
        empty: 'There is a guide in the box',
      }),
      'warranty-options': plans({
        doc: 'How long it is covered, and what against.',
        title: 'Cover it for longer',
        per: 'once',
        choose: 'Take this cover',
        path: 'kits/electronics/setup-guide',
        rows: [
          'What the law gives you | 0 | You trust the device. | Two years; Faults from the factory',
          'Two years more | 39 | You keep things for long. | Four years; Faults from the factory; Worn batteries',
          'Everything | 79 | Things fall down at your place. | Four years; Faults from the factory; Worn batteries; Drops and water',
        ],
      }),
      'repair-score': scale({
        doc: 'How easy it is to repair, from 0 to 10.',
        title: 'Can it be repaired?',
        ...fact('Repair score'),
        unit: 'of 10',
        levels: [
          'Hardly | Glued together. Spare parts are hard to get | 0',
          'By an expert | Opens with special tools | 4',
          'By a repair café | Screws instead of glue, parts for seven years | 6',
          'At your kitchen table | Everything can be swapped, and the guide is free | 8',
        ],
        empty: 'Nobody has rated how well it can be repaired',
      }),
      'energy-label': scale({
        doc: 'How much power it needs, on the scale from G to A.',
        title: 'Energy label',
        ...fact('Energy class'),
        example: 'C',
        levels: [
          'G | Needs the most',
          'F | Needs a lot',
          'E | Usual for older devices',
          'D | Usual for new ones',
          'C | Better than most',
          'B | Needs very little',
          'A | Needs the least there is',
        ],
      }),
    }),
  ),

  phones: kit(
    `
Storage* | choice | 128 GB; 64 GB; 256 GB; 512 GB
Memory | number GB | 8; 6; 12
Colour* | colour | Graphite; Mint; White
Condition* | choice | Very good; Like new; Good; Cracked
Battery capacity left* | number % | 88; 97; 79
Network | choice | 5G; 4G
Locked to a network | yes | no; yes
SIM | choice | One SIM and eSIM; Two SIMs; eSIM only
Screen size | number inches | 6.1; 6.7; 5.4
Updates until | year | 2029; 2027; 2031
Screen replaced | yes | no; yes
Signed out of every account | yes | yes; no
Device number | serial-number | 35-209900-176148-1
`,
    (fact) => ({
      'battery-health': scale({
        doc: 'How much the battery still holds of what it held when new.',
        title: 'Battery',
        ...fact('Battery capacity left'),
        unit: '% left',
        levels: [
          'Swap it soon | Hardly gets through a morning | 0',
          'Noticeably tired | You charge it again in the afternoon | 75',
          'Good | Gets through a day | 83',
          'Like new | Gets through a day and a half | 93',
        ],
        empty: 'The seller hasn’t looked at the battery',
      }),
      'network-lock': check({
        doc: 'Whether a SIM card of one’s own provider works in it.',
        title: 'Does your SIM work in it?',
        ask: 'Your provider',
        attribute: { name: 'networks', label: 'Networks it works with' },
        columns: 'name:Provider|note:Note',
        rows: [
          'Beacon Mobile | 5G and calls over the internet.',
          'Tidewater Telecom | 5G and calls over the internet.',
          'Juniper Talk | 4G only.',
        ],
        examples: ['Beacon Mobile', 'Juniper Talk'],
        fits: 'Yes, {answer} works in it.',
        fails:
          'We don’t know about {answer}. The phone isn’t locked, so it should.',
      }),
      'storage-picker': picker({
        doc: 'How much storage, and what fits on it.',
        title: 'How much storage?',
        attribute: { name: 'storage-offered', label: 'Storage to choose from' },
        rows: [
          '64 GB | Enough if photos go to the cloud',
          '128 GB | About 20,000 photos beside your apps',
          '256 GB | For videos and games',
          '512 GB | For who films in 4K',
        ],
        empty: 'It comes with one size of storage',
        path: 'kits/phones',
        next: 'Choose a plan for it',
      }),
      'plan-bundle': plans({
        doc: 'The phone with a plan, and what that costs a month.',
        title: 'With a plan',
        path: 'kits/phones',
        choose: 'Take this plan',
        rows: [
          'Small | 19 | Mostly in a wireless network. | 5 GB; Calls and texts; No contract',
          'Medium | 29 | On the way every day. | 25 GB; Calls and texts; 24 months; Phone half price',
          'Large | 45 | Films on the train. | Unlimited data; Calls and texts; 24 months; Phone for 1',
        ],
      }),
      'device-number-check': check({
        doc: 'Whether the phone was reported stolen or is still being paid off.',
        title: 'Check the device number',
        ask: 'Device number, dial *#06#',
        attribute: { name: 'device-numbers', label: 'Device numbers' },
        columns: 'name:Number|note:What the register says',
        rows: [
          '352099001761481 | Not stolen, not locked, paid off.',
          '352099001761499 | The second number of the same phone.',
        ],
        examples: ['352099001761481'],
        fits: '{answer} belongs to this phone.',
        fails:
          '{answer} isn’t the number of this phone. Don’t pay before you know why.',
        empty: 'The seller hasn’t given the device number',
      }),
      'camera-samples': pictures({
        doc: 'Pictures taken with this very phone.',
        title: 'Taken with this phone',
        attribute: { name: 'phone-pictures', label: 'Pictures it took' },
        rows: [
          'drawn:landscape:200:0 | The harbour at noon, not edited',
          'drawn:paw:30:0 | A dog that didn’t sit still, at night mode',
          'drawn:plate:15:0 | Lunch, from 10 cm away',
        ],
        empty: 'There are no pictures from its camera yet',
      }),
    }),
  ),

  computers: kit(
    `
Kind | choice | Laptop; Desktop; Mini; All-in-one; Workstation
Processor* | text | Halvard 7, 8 cores; Orrin M2, 10 cores; Halvard 5, 6 cores
Memory* | number GB | 16; 8; 32; 64
Storage* | number GB | 512; 256; 2000
Graphics | text | Quill RTX 60, 8 GB; Built into the processor; Quill RTX 80, 16 GB
Screen size | number inches | 14; 16; 27
Resolution | text | 2560 × 1600; 1920 × 1080; 3840 × 2160
Battery lasts | number h | 11; 6; 18
System | choice | Included; Free one installed; None
Keyboard | choice | English; German; Spanish; French
Weight | weight | 1.4 kg; 2.3 kg; 9.8 kg
Memory can be added | yes | yes; no
Battery cycles | number | 214; 38; 690
`,
    () => ({
      'build-your-own': builder({
        doc: 'A computer part by part, with the price on every step.',
        title: 'Build it yourself',
        rows: [
          'Processor | 6 cores | 210',
          'Processor | 8 cores | 330',
          'Processor | 16 cores | 640',
          'Memory | 16 GB | 55',
          'Memory | 32 GB | 98',
          'Graphics | Built in | 0',
          'Graphics | 8 GB, for games at 1440p | 480',
          'Storage | 1 TB | 78',
          'Storage | 2 TB | 139',
          'Case | Quiet, black | 90',
          'Case | Glass side, white | 125',
        ],
        send: {
          what: 'build-your-own',
          label: 'Have it built',
          done: 'We check that everything fits, and answer today.',
        },
      }),
      'benchmark-chart': ranking({
        doc: 'How fast it is beside others people consider.',
        title: 'How fast is it?',
        what: 'Computer',
        measure: 'Points',
        attribute: { name: 'benchmarks', label: 'Benchmark, points' },
        rows: [
          'This one | 14200',
          'The model before it | 9800',
          'A usual office laptop | 6100',
          'The fastest we tested | 27400',
        ],
        empty: 'Nobody has measured how fast it is',
      }),
      'port-overview': drawing({
        doc: 'Which cable goes in where.',
        title: 'Ports',
        attribute: { name: 'ports', label: 'Ports' },
        rows: [
          'Two USB-C | 14 | 62 | 40 Gbit/s. Both charge, both take a screen.',
          'USB-A | 26 | 64 | For your old mouse and sticks.',
          'HDMI 2.1 | 78 | 63 | A 4K screen at 120 Hz.',
          'Headphones | 88 | 65 | With a microphone.',
        ],
        empty: 'The seller hasn’t described the ports',
      }),
      'upgrade-options': builder({
        doc: 'What can be made larger before it is sent.',
        title: 'Make it larger',
        rows: [
          'Memory | As it is, 16 GB | 0',
          'Memory | 32 GB | 85',
          'Memory | 64 GB | 210',
          'Storage | As it is, 512 GB | 0',
          'Storage | 2 TB | 130',
          'Battery | As it is | 0',
          'Battery | New one | 95',
        ],
        fromPrice: true,
        send: {
          what: 'upgrade-options',
          label: 'Order it like this',
          done: 'The seller has your wishes, and tells you when it is ready.',
        },
      }),
      'game-performance': chart({
        doc: 'Pictures a second in games people know.',
        title: 'How games run',
        measure: 'Pictures a second',
        axis: 'Game',
        attribute: { name: 'game-speed', label: 'Pictures a second in games' },
        rows: [
          'Lantern Keep | 144',
          'Sable Rally | 118',
          'Nomad Skies | 76',
          'Ridge Wars | 61',
        ],
        empty: 'Nobody has tried games on it',
      }),
    }),
  ),

  audio: kit(
    `
Kind* | choice | Headphones; Speakers; Amplifier; Turntable; Microphone; Soundbar
Power | number W | 80; 25; 250
Impedance | number Ω | 8; 32; 4
Frequencies | text | 45 Hz to 28 kHz; 20 Hz to 20 kHz
Sensitivity | number dB | 87; 92; 102
Wireless* | yes | yes; no
Battery lasts | number h | 30; 0; 12
Noise cancelling | yes | yes; no
Connections* | choices | Cinch; Bluetooth; Optical; XLR; Phono; USB-C > Cinch, Bluetooth, Optical; USB-C, Bluetooth
Good for rooms of | text | 15 to 30 m²; Up to 12 m²
Colour | colour | Walnut; Black; White
`,
    () => ({
      'listening-samples': player({
        doc: 'Recorded through this device, to be heard with headphones.',
        title: 'Listen to it',
        kind: 'audio',
        attribute: { name: 'listening-samples', label: 'Recordings of it' },
        rows: [
          'A voice with a guitar | /demo/sample.wav | 0:42',
          'A double bass, played softly | /demo/sample.wav | 0:35',
          'A full orchestra | /demo/sample.wav | 1:10',
        ],
        empty: 'There is no recording of it yet',
      }),
      'frequency-chart': chart({
        doc: 'How loud it plays low, middle and high notes.',
        title: 'From low to high',
        measure: 'Loudness',
        axis: 'Frequency',
        unit: 'dB',
        attribute: { name: 'frequency-response', label: 'Frequency response' },
        rows: [
          '50 Hz | 81',
          '100 Hz | 86',
          '500 Hz | 88',
          '1 kHz | 87',
          '5 kHz | 88',
          '10 kHz | 90',
          '20 kHz | 83',
        ],
        empty: 'Nobody has measured it',
      }),
      'room-match': match({
        doc: 'In which rooms it sounds good.',
        title: 'Does it suit your room?',
        attribute: { name: 'rooms-it-suits', label: 'Rooms it suits' },
        rows: [
          'Living room, 20 to 30 m² | 95 | Fills it without booming',
          'Study, 12 m² | 70 | Fine, if it stands 20 cm from the wall',
          'Open kitchen, 50 m² | 40 | Gets thin at a party',
        ],
        verdicts: ['For one kind of room', 'For most rooms', 'For every room'],
      }),
      'connection-guide': steps({
        doc: 'Which cable goes from where to where.',
        title: 'Connect it',
        attribute: { name: 'connecting', label: 'Connecting it' },
        rows: [
          'Turn everything off | Plugging in under power can crack a speaker.',
          'Speakers first | Red to red, black to black, on both sides.',
          'Then the player | Into “Line in”. A turntable goes into “Phono”.',
          'Turn it down | Volume to zero, then switch it on.',
        ],
        empty: 'There is a guide in the box',
      }),
    }),
  ),

  cameras: kit(
    `
Kind | choice | Mirrorless; Reflex; Compact; Film; Lens
Mount* | choice | K-mount; E-type; Z-type; M39; Fixed lens
Sensor* | choice | Full frame; APS-C; Micro four thirds; One inch; 35 mm film
Resolution* | number MP | 24; 45; 16
Pictures taken* | number | 18400; 2100; 96000
Built for | number pictures | 200000; 100000
Video | text | 4K at 60 pictures a second; Full HD
Stabilised | yes | yes; no
Weather-sealed | yes | yes; no
Weight | weight | 650 g; 380 g; 1.2 kg
Batteries | number | 2; 1; 3
Fungus or dust | choice | None; A little dust; Fungus
`,
    (fact) => ({
      'lens-fit': check({
        doc: 'Which lenses fit the mount.',
        title: 'Do your lenses fit?',
        ask: 'Name of the lens or mount',
        attribute: { name: 'lenses', label: 'Lenses that fit' },
        columns: 'name:Lens|note:How well',
        rows: [
          'Kestrel 50 mm K-mount | Directly, with autofocus.',
          'Kestrel 24-70 mm K-mount | Directly, with autofocus.',
          'Older M42 screw lenses | With a ring. You focus by hand.',
        ],
        examples: ['50 mm', 'M42'],
        fits: 'Yes, “{answer}” fits.',
        fails: '“{answer}” doesn’t fit, or nobody has tried it.',
      }),
      'shutter-count': scale({
        doc: 'How many pictures it took, of the ones it was built for.',
        title: 'How much it was used',
        ...fact('Pictures taken'),
        unit: 'pictures',
        highIs: 'bad',
        levels: [
          'Hardly used | It could be sold as new | 0',
          'Used for fun | A few years of weekends | 10000',
          'Used for work | Ask for the last service | 60000',
          'Near the end | A new shutter costs about a tenth of the camera | 150000',
        ],
        empty: 'The seller hasn’t counted the pictures',
      }),
      'sample-photos': pictures({
        doc: 'What this camera sees, right from the card.',
        title: 'Taken with it',
        attribute: { name: 'sample-photos', label: 'Photos it took' },
        rows: [
          'drawn:landscape:215:0 | Hollowdale at six in the morning, f/8, 1/60 s',
          'drawn:person:20:0 | Portrait at the window, f/1.8, 1/250 s',
          'drawn:ring:45:0 | A ring from close up, f/11, on a tripod',
        ],
        empty: 'There are no pictures from it yet',
      }),
      'sensor-comparison': scene({
        doc: 'How large the sensor is beside the one in a phone.',
        title: 'How large is the sensor?',
        attribute: { name: 'sensor-size', label: 'Sensor, measured' },
        rows: ['This one | 3.6 | 2.4', 'APS-C | 2.35 | 1.56'],
        beside: 'In a phone | 1 | 0.75',
        empty: 'The seller hasn’t given the size of the sensor',
      }),
      'kit-builder': builder({
        doc: 'Everything around the camera, put together at once.',
        title: 'Build a kit',
        rows: [
          'Lens | None | 0',
          'Lens | 35 mm, for people and streets | 420',
          'Lens | 24-70 mm, for everything | 890',
          'Card | 64 GB | 24',
          'Card | 256 GB, fast enough for video | 85',
          'Bag | Shoulder bag | 49',
          'Bag | Backpack with room for a laptop | 119',
        ],
        fromPrice: true,
        send: {
          what: 'kit-builder',
          label: 'Ask for this kit',
          done: 'The seller puts it together, and answers with a price.',
        },
      }),
    }),
  ),

  appliances: kit(
    `
Kind | choice | Washing machine; Fridge; Dishwasher; Oven; Dryer; Hob
Energy class* | choice | A; B; C; D; E; F; G
Power use a year | number kWh | 152; 98; 310
Water for each run | number l | 44; 9.5; 0
Noise* | number dB | 51; 38; 72
Holds* | text | 8 kg; 14 place settings; 280 l
Width* | number cm | 60; 45; 90
Height | number cm | 85; 178; 82
Depth | number cm | 58; 65; 55
Door opens | choice | To the left; To the right; Either way; Downwards
Built in | choice | Stands free; Built in; Below the worktop
Spare parts until | year | 2034; 2030
Bought on | date | 2022-10-10; 2025-01-20
`,
    (fact) => ({
      'energy-label': scale({
        doc: 'How much power it needs, on the scale from G to A.',
        title: 'Energy label',
        ...fact('Energy class'),
        example: 'B',
        levels: [
          'G | Needs the most. A new one pays off within years',
          'F | Needs a lot',
          'E | Usual for a machine of ten years',
          'D | Usual',
          'C | Better than most',
          'B | Needs very little',
          'A | Needs the least there is',
        ],
      }),
      'space-check': check({
        doc: 'Whether it fits the gap in the kitchen.',
        title: 'Does it fit your gap?',
        ask: 'Width of the gap in centimetres',
        attribute: { name: 'gaps', label: 'Gaps it fits' },
        columns: 'name:Gap|note:How well',
        rows: [
          '60 cm | It fits, but only just. It has to go in straight.',
          '61 cm | It fits.',
          '62 cm | It fits, with air on both sides.',
          '65 cm | It fits. A strip closes the rest.',
        ],
        examples: ['62', '60'],
        fits: '{answer} cm is wide enough.',
        fails: '{answer} cm isn’t enough, or nobody has tried it.',
      }),
      'noise-level': scale({
        doc: 'How loud it is, beside sounds everybody knows.',
        title: 'How loud is it?',
        ...fact('Noise'),
        unit: 'dB',
        highIs: 'bad',
        levels: [
          'Like a library | You hear only the click of the door | 0',
          'Like quiet talking | Fine for an open kitchen | 42',
          'Like a street outside | Close the door | 54',
          'Like a vacuum cleaner | Better in the cellar, and not at night | 68',
        ],
        empty: 'The seller hasn’t said how loud it is',
      }),
      installation: plans({
        doc: 'Who brings it, connects it and takes the old one.',
        title: 'Have it connected',
        per: 'once',
        choose: 'Book this',
        path: 'kits/appliances',
        rows: [
          'To the door | 29 | You have strong friends. | Delivery to the front door',
          'Connected | 69 | You want to wash today. | Delivery to the front door; Carried to its place; Connected; Test run',
          'Built in | 119 | It goes into a kitchen. | Delivery to the front door; Carried to its place; Connected; Test run; Front panel mounted',
        ],
      }),
      'old-appliance-pickup': action({
        doc: 'Has the old one taken away when the new one comes.',
        icon: 'returns',
        label: 'Take my old one with you',
        text: 'The fitters take it down the stairs and to the recycling yard. It costs nothing.',
        run: "this.store.send('old-appliance-pickup', { wants: 'pickup' }, this.listingId)",
        done: 'We take your old one along',
      }),
      'programme-list': records({
        doc: 'What each programme is for, how long it runs and what it needs.',
        title: 'Programmes',
        attribute: { name: 'programmes', label: 'Programmes' },
        columns:
          'name:Programme|minutes:Runs for:number:min|water:Water:number:l|power:Power:number:kWh',
        rows: [
          'Eco 40-60 | 208 | 44 | 0.49',
          'Mixed 40 °C | 95 | 52 | 0.72',
          'Quick 20 °C | 30 | 38 | 0.21',
          'Wool by hand | 42 | 60 | 0.24',
          'Cotton 90 °C | 135 | 58 | 2.1',
        ],
        empty: 'The seller hasn’t listed the programmes',
        rowDoc: 'One programme, and what it needs.',
      }),
    }),
  ),
};
