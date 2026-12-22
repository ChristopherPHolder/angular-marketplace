/** People who do something for others: jobs, trades, care and lessons. */
import { check, form } from '../families/asking.mjs';
import {
  calculator,
  days,
  finder,
  plans,
  slots,
} from '../families/choosing.mjs';
import { match, ranking, scale } from '../families/numbers.mjs';
import { explainer, records, steps, tags } from '../families/reading.mjs';
import { map, pictures } from '../families/seeing.mjs';
import { badge } from '../families/telling.mjs';
import { card } from './families/card.mjs';
import { figure } from './families/figure.mjs';
import { kit } from './kit.mjs';

export const PEOPLE = {
  jobs: kit(
    `
Job title* | text | Nurse for the night shift; Baker; Bookkeeper
Hours a week* | number h | 38; 20; 40
Contract* | choice | Permanent; For a year; Internship; By the hour
Pay a month* | number | 3400; 2600; 5200
Place | text | Westbrook; Port Alder; From home
From home | choice | Two days a week; Never; Always
Starts | date | 2026-05-01; 2026-04-01
Days off | number days | 30; 28
Experience | choice | Some years; None needed; Many years
Languages | language | en; de; en, es
Apply until | date | 2026-04-10; 2026-03-31
Company size | number people | 85; 12; 2400
`,
    (fact) => ({
      'salary-range': scale({
        doc: 'Where the pay stands between what others pay for this job.',
        title: 'What it pays',
        ...fact('Pay a month'),
        unit: 'a month',
        levels: [
          'Below others | Ask what else they offer | 0',
          'As others pay | Usual with a few years of experience | 2800',
          'Above others | One in four pays as much | 3300',
          'Far above | Expect somebody to ask why | 4300',
        ],
        empty: 'They don’t say what they pay. Ask before you apply',
      }),
      'application-form': form({
        doc: 'Applies in five minutes, without a letter.',
        title: 'Apply',
        text: 'No letter, no photo, no date of birth. A CV can follow.',
        fields: [
          'name:Your name:text!',
          'email:E-mail:email!',
          'years:Years you have done this:number',
          'why:What do you want to do there?:long-text!',
          'start:When could you start?:date',
        ],
        submit: 'Apply',
        done: 'Your application is there. You hear from them within a week',
      }),
      'company-profile': card({
        doc: 'Who one would work for.',
        title: 'Who you would work for',
        icon: 'store',
        attribute: { name: 'employer', label: 'Employer' },
        columns: 'name:Company|role:Does|text:What it is like there',
        rows: [
          'Clinic at the Weir | 85 people look after 60 beds | The shifts are planned six weeks ahead, and stay as they are. There is a kitchen of our own, and somebody who fixes your bicycle on Thursdays.',
        ],
        empty: 'The employer hasn’t introduced itself yet',
      }),
      benefits: tags({
        doc: 'What comes on top of the pay.',
        title: 'On top of the pay',
        icon: 'check',
        attribute: { name: 'benefits', label: 'Benefits' },
        rows: [
          '30 days off',
          'Your birthday, too',
          'Train ticket paid',
          'Childcare next door',
          'Four weeks of training a year',
        ],
        empty: 'They promise nothing beside the pay',
      }),
      'skills-match': match({
        doc: 'How well one’s own skills fit what they look for.',
        title: 'Does it fit you?',
        attribute: { name: 'skills-asked', label: 'Skills they look for' },
        columns:
          'name:Skill|share:Weight, in percent:number|text:What they mean',
        rows: [
          'Care for people | 100 | Three years on a ward, or trained for it',
          'Stay calm | 80 | You are alone with 20 people from ten to six',
          'Write it down | 60 | A computer, but an easy one',
          'Spanish | 30 | Some of the patients speak nothing else',
        ],
        empty: 'They teach you everything',
      }),
      'interview-steps': steps({
        doc: 'What happens after applying, and how long it takes.',
        title: 'What happens next',
        attribute: {
          name: 'interview-steps',
          label: 'Steps until the contract',
        },
        columns: 'when:When|title:Step|text:What happens',
        rows: [
          'Within a week | A call | Twenty minutes with the head of the team.',
          'A week later | A visit | You see the ward, and meet two who work there.',
          'Whenever you like | A paid trial shift | Four hours, so both sides know.',
          'Two days later | An answer | A yes, or an honest reason.',
        ],
        empty: 'Ask how they choose',
      }),
    }),
  ),

  freelancers: kit(
    `
Works as* | choice | Designer; Developer; Photographer; Writer; Consultant; Illustrator
Price for an hour* | number | 85; 45; 140
Price for a day | number | 640; 340; 1050
Works from | choice | From home; At your place; Both
Lives in | text | Lindenau; Port Alder
Languages* | language | en, de; en; es, en
Years doing this* | number years | 9; 2; 22
Hours a week free | number h | 20; 8; 40
Answers within hours | number h | 3; 24
Projects done | number | 64; 5; 210
Tools | tags | Pencil, Vector drawing; Notebook, Recorder
Rounds of changes | number | 2; 1; 3
`,
    (fact) => ({
      portfolio: pictures({
        doc: 'What they made for others.',
        title: 'What I made',
        attribute: { name: 'portfolio', label: 'Earlier work' },
        rows: [
          'drawn:book:300:0 | A cookbook for a harbour kitchen, 140 pages',
          'drawn:bottle:90:0 | Labels for four juices',
          'drawn:screen:210:0 | A timetable people understand',
        ],
        empty: 'Ask to see earlier work',
      }),
      'service-packages': plans({
        doc: 'Three packages with a fixed price.',
        title: 'What do you need?',
        per: 'fixed price',
        choose: 'Ask for this one',
        path: 'kits/freelancers',
        attribute: { name: 'packages', label: 'Packages' },
        rows: [
          'A quick one | 280 | One page or one idea. | One draft; One round of changes; Done in 5 days',
          'The usual | 950 | A small shop that starts. | Two drafts; Two rounds of changes; All files; Done in 3 weeks',
          'All of it | 2400 | You want to stop thinking about it. | Three drafts; Changes until it fits; All files; Help for half a year',
        ],
        empty: 'Every project gets its own price',
      }),
      'rate-card': records({
        doc: 'What an hour of each kind of work costs.',
        title: 'What an hour costs',
        attribute: { name: 'rates', label: 'Prices by kind of work' },
        columns: 'name:Work|price:An hour:money|note:Note',
        rows: [
          'Drawing and design | 85 | At least two hours',
          'Meetings | 60 | The first half hour is free',
          'Weekend | 125 | Only if it burns',
          'Travel | 40 | By train, with a laptop open',
        ],
        empty: 'Ask for a price',
        rowDoc: 'A kind of work, and its price.',
      }),
      availability: days({
        doc: 'When they have time for something new.',
        title: 'When do they have time?',
        attribute: { name: 'busy-days', label: 'Days they are busy' },
        rows: ['2026-03-09 | 2026-03-20', '2026-04-06 | 2026-04-10'],
        choose: 'Ask for this start',
        path: 'kits/freelancers',
      }),
      'project-brief': form({
        doc: 'Tells what the project is about, so the first answer is already useful.',
        title: 'Tell me about your project',
        text: 'Three sentences are enough. I ask when something is missing.',
        fields: [
          'what:What should it become?:long-text!',
          'who:For whom is it?:text!',
          'budget:Your budget:choice:Up to 500/500 to 2,000/More/I don’t know yet',
          'when:Until when?:date',
        ],
        submit: 'Send',
        done: 'Thank you! You get an answer with a price or with questions',
      }),
      'response-time': figure({
        doc: 'How quickly they answer, beside others.',
        title: 'Answers quickly',
        value: "numberIn(listing.attributes['answers-within-hours'])",
        before: 'about',
        with: "attributes: { 'answers-within-hours': 3, 'others-answer-within': 19 }",
        expected: 3,
        unit: 'hours',
        beside: {
          label: 'Others who do this',
          attribute: {
            name: 'others-answer-within',
            label: 'Hours until others answer',
            type: 'number',
          },
          example: 19,
        },
        lessIsBetter: true,
        text: 'On working days. At the weekend the phone is off.',
        asks: [fact.all('Answers within hours')],
        empty: 'They haven’t answered often enough to tell',
      }),
    }),
  ),

  'home-services': kit(
    `
Trade* | choice | Plumber; Electrician; Painter; Cleaner; Gardener; Joiner; Mover
Price for an hour* | number | 58; 24; 95
Way there | number | 25; 0; 45
Comes within* | number days | 3; 0; 14
Works up to | number km | 30; 12; 80
In an emergency | choice | At night, too; In the daytime; No
People who come | number | 2; 1; 5
Years doing this | number years | 14; 3; 41
Guarantee | number years | 5; 2; 1
Insured up to | number | 3000000; 1000000
Bring their own material | yes | yes; no
`,
    (fact) => ({
      'quote-request': form({
        doc: 'Describes the work, so somebody can name a price without coming first.',
        title: 'Ask for a price',
        text: 'The more you write, the closer the price. Photos can follow in the chat.',
        fields: [
          'what:What needs doing?:long-text!',
          'where:Where? Street and town:text!',
          'when:How soon?:choice!:Today/This week/It can wait',
          'phone:Phone:phone',
        ],
        submit: 'Ask for a price',
        done: 'You get a price within a day',
      }),
      'service-area': map({
        from: 'listing',
        doc: 'How far they drive, and what the way costs.',
        title: 'Where they come',
        attribute: { name: 'service-area', label: 'Places they come to' },
        rows: [
          'Westbrook | 4 | The way is free',
          'Lindenau | 14 | 25 for the way',
          'Hollowdale | 28 | 25 for the way, only on Tuesdays',
        ],
      }),
      'licence-check': badge({
        doc: 'Which papers were checked, and when.',
        title: 'Papers we checked',
        icon: 'check',
        attribute: { name: 'licences', label: 'Licences' },
        columns: 'name:What|text:What it means|by:Checked by|day:Day:day',
        rows: [
          'Master of the trade | May work on gas and water, and train others | Chamber of Trades, Westbrook | 2026-01-12',
          'Liability insurance | Pays if a pipe bursts, up to 3 million | Harbour Mutual | 2026-01-02',
        ],
        empty: 'We haven’t seen any papers yet',
      }),
      'work-examples': pictures({
        doc: 'Before and after, from real homes.',
        title: 'Before and after',
        attribute: { name: 'work-examples', label: 'Examples of the work' },
        rows: [
          'drawn:house:30:0 | A bathroom of 1974, before',
          'drawn:house:200:0 | The same bathroom, eleven days later',
          'drawn:tool:200:0 | New pipes, before the wall was closed',
        ],
        empty: 'They haven’t shown any work yet',
      }),
      'time-window': slots({
        doc: 'When somebody can come. They ring half an hour before.',
        title: 'When may they come?',
        attribute: { name: 'time-windows', label: 'When they can come' },
        rows: [
          '2026-03-11 | 08:00; 13:00',
          '2026-03-12 | 08:00; 10:00; 15:00',
          '2026-03-16 | 13:00',
        ],
        empty: 'They call you to find a time',
        choose: 'Ask for this time',
        path: 'kits/home-services',
        rowDoc: 'A day, and when they can come.',
      }),
      'price-estimate': fact.asks(
        calculator({
          doc: 'What the work costs with hours, material and the way there.',
          title: 'What will it cost?',
          fields: [
            'hours:Hours:h:4:0.5:200:0.5',
            'people:People:people:1:1:10:1',
            'rate:Price for an hour:money:58:10:300:1',
            'material:Material:money:120:0:20000:10',
            'way:Way there:money:25:0:300:5',
          ],
          results: [
            'total:Together, about:money',
            'work:Of that, work:money',
            'high:If it takes longer:money',
          ],
          how: 'The upper end adds a third to the hours. That happens in one of five homes.',
          body: `const work = hours * people * rate;
const total = work + material + way;
const high = total + work / 3;`,
          from: fact.start('Price for an hour', 'rate'),
          other: { hours: 10 },
        }),
        'Price for an hour',
      ),
    }),
  ),

  healthcare: kit(
    `
Kind* | choice | Doctor; Dentist; Physiotherapy; Psychotherapy; Midwife; Optician
Field* | text | Knees and shoulders; Teeth of children; Sleep
Next appointment in* | number days | 4; 1; 38
An appointment takes | number min | 30; 50; 15
Price without insurance | number | 75; 120; 40
Insurance | choice | Public and private; Private only; You pay yourself
New patients* | yes | yes; no
Languages | language | en, de; en; es, en
By video | yes | yes; no
Step-free | yes | yes; no
Home visits | yes | no; yes
Years of practice | number years | 18; 6; 30
`,
    () => ({
      specialities: tags({
        doc: 'What they treat most often.',
        title: 'What they treat',
        icon: 'heart',
        attribute: { name: 'specialities', label: 'Specialities' },
        rows: [
          'Knees after a fall',
          'Shoulders that freeze',
          'Backs of people who sit',
          'After an operation',
          'Runners',
        ],
        empty: 'Ask whether they treat what you have',
      }),
      appointment: slots({
        doc: 'The next free appointments.',
        title: 'Next free appointments',
        attribute: { name: 'free-appointments', label: 'Free appointments' },
        rows: [
          '2026-03-13 | 08:20; 11:40',
          '2026-03-16 | 09:00; 14:30; 17:10',
          '2026-03-18 | 12:00',
        ],
        empty: 'Nothing is free online. Call them',
        choose: 'Take this appointment',
        path: 'kits/healthcare',
        rowDoc: 'A day, and its free appointments.',
      }),
      'insurance-accepted': check({
        doc: 'Whether one’s own insurance pays here.',
        title: 'Does your insurance pay?',
        ask: 'Name of your insurance',
        attribute: { name: 'insurances', label: 'Insurances' },
        columns: 'name:Insurance|note:What it pays',
        rows: [
          'Harbour Mutual | Pays all of it.',
          'Union Health | Pays all of it, with a letter from your doctor.',
          'Alder Private | Pays, and you get the bill first.',
        ],
        examples: ['Harbour Mutual', 'Union Health'],
        fits: 'Yes, {answer} pays here.',
        fails: 'We don’t know {answer} here. Ask them before you come.',
        empty: 'Ask whether your insurance pays',
      }),
      'clinic-facilities': tags({
        doc: 'What to expect in the building.',
        title: 'In the practice',
        icon: 'check',
        attribute: { name: 'practice', label: 'In the practice' },
        rows: [
          'Lift',
          'Toilet for wheelchairs',
          'A corner for children',
          'Two parking spaces at the door',
          'X-ray in the same house',
        ],
        empty: 'Ask what the practice is like',
      }),
      'patient-advice': explainer({
        doc: 'What to bring, and what to do before and after.',
        title: 'Before and after',
        attribute: { name: 'patient-advice', label: 'Advice for patients' },
        rows: [
          'What to bring | Your insurance card, older pictures and a list of what you take.',
          'What to wear | Something you can move in. Shorts are perfect.',
          'Before | Eat normally. Come five minutes early, not twenty.',
          'After | Drive home yourself only if nothing hurts.',
          'If it gets worse | Call. At night, 112 is the right number, not our answering machine.',
        ],
        empty: 'They tell you everything on the phone',
      }),
    }),
  ),

  'care-services': kit(
    `
Kind* | choice | Care at home; Day care; Company; Night watch; Childcare; Care home
Price for an hour* | number | 28; 19; 46
Hours a week* | number h | 12; 4; 40
Paid by insurance | choice | Partly; Fully; No
Languages | language | en, es; de; en
Level of care | choices | 1; 2; 3; 4; 5 > 2, 3; 4, 5
Same person comes | choice | Always; Mostly; Changes
At night | yes | yes; no
Cooks | yes | yes; no
Drives | yes | yes; no
Comes within | number km | 15; 5; 40
Experience* | number years | 11; 2; 25
`,
    () => ({
      'carer-profile': card({
        doc: 'Who comes, and what they are like.',
        title: 'Who comes to you',
        icon: 'user',
        attribute: { name: 'carer', label: 'Carer' },
        columns: 'name:Name|role:Does|text:About them',
        rows: [
          'Pilar Ostrander | Care at home, and long walks | Eleven years with people who forget. Cooks what her grandmother cooked, plays cards for matches, and doesn’t let anybody win on purpose.',
        ],
        empty: 'You meet them before the first visit',
      }),
      'visit-schedule': slots({
        doc: 'When somebody comes in the next days.',
        title: 'When they come',
        attribute: { name: 'visits', label: 'Visits that are possible' },
        rows: [
          '2026-03-10 | 07:30; 12:00; 19:00',
          '2026-03-11 | 07:30; 19:00',
          '2026-03-12 | 07:30; 12:00; 19:00',
        ],
        empty: 'You agree on the times together',
        choose: 'Ask for this visit',
        path: 'kits/care-services',
        rowDoc: 'A day, and when somebody can come.',
      }),
      qualifications: badge({
        doc: 'What they learned, and what we checked.',
        title: 'Learned and checked',
        icon: 'check',
        attribute: { name: 'care-qualifications', label: 'Qualifications' },
        columns: 'name:What|text:What it means|by:From|day:Day:day',
        rows: [
          'Trained nurse for the elderly | Three years, with an exam. May give medicine | School of Care, Lindenau | 2015-07-30',
          'Clean record | No entries, asked for again every two years | Town hall of Westbrook | 2025-11-04',
          'First aid | Practised on dolls, and once for real | Rescue Service Westbrook | 2025-09-18',
        ],
        empty: 'We haven’t seen any papers yet',
      }),
      'care-level': finder({
        doc: 'How much help somebody needs. It replaces no doctor.',
        title: 'How much help is needed?',
        questions: [
          'Getting up and washing | Alone; With a little help; Only with help',
          'Eating and drinking | Alone; Somebody has to cook; Somebody has to be there',
          'Finding the way | Always; Forgets now and then; Gets lost',
        ],
        advice: [
          'Company, twice a week | Shopping, a walk, somebody who notices when something changes.',
          'Help every day | An hour in the morning, half an hour in the evening. Insurance usually pays a part.',
          'Somebody around the clock | Talk to a doctor and your insurance first. We come along if you like.',
        ],
        path: 'kits/care-services',
        linkLabel: 'Ask for a visit',
      }),
      'family-notes': form({
        doc: 'What only the family knows, for the person who comes.',
        title: 'What should they know?',
        text: 'Only the carer reads it. How someone takes their coffee matters as much as their medicine.',
        fields: [
          'likes:What do they like?:long-text!',
          'dislikes:What do they not like at all?:long-text',
          'medicine:Medicine, and when:long-text',
          'call:Whom should we call?:text!',
        ],
        submit: 'Pass it on',
        done: 'The carer has it before the first visit',
      }),
    }),
  ),

  tutoring: kit(
    `
Subject* | choice | Maths; English; Physics; Chemistry; Music; Spanish; Drawing
For whom* | choice | Year 5 to 10; Primary school; Before the final exam; Adults
Price for an hour* | number | 32; 18; 60
A lesson takes | number min | 60; 45; 90
Where | choice | Online; At your place; At mine
Group up to | number people | 1; 4; 8
Language of the lesson | language | en; de; es
Years of teaching | number years | 7; 2; 30
First lesson free | yes | yes; no
Can be paid by the school | yes | no; yes
Homework | choice | A little; None; Every time
`,
    () => ({
      'subjects-and-levels': records({
        doc: 'Which subjects up to which year.',
        title: 'What I teach',
        attribute: { name: 'subjects', label: 'Subjects and levels' },
        columns: 'name:Subject|level:Up to|exam:Prepares for exams:yes',
        rows: [
          'Maths | The final exam | yes',
          'Physics | Year 10 | yes',
          'Learning how to learn | Everybody | no',
        ],
        empty: 'Ask what they teach',
        rowDoc: 'A subject, and how far it goes.',
      }),
      'tutor-profile': card({
        doc: 'Who teaches, and how.',
        title: 'Who teaches',
        icon: 'user',
        attribute: { name: 'tutor', label: 'Tutor' },
        columns: 'name:Name|role:Teaches|text:How a lesson goes',
        rows: [
          'Bram Calder | Maths, with cake | Failed maths once, and knows exactly where it gets lost. We start with what you can do, draw a lot, and stop when the hour is over.',
        ],
        empty: 'The tutor hasn’t introduced themselves yet',
      }),
      'lesson-calendar': slots({
        doc: 'Which lessons are still free.',
        title: 'Free lessons',
        attribute: { name: 'free-lessons', label: 'Free lessons' },
        rows: [
          '2026-03-10 | 15:00; 16:15',
          '2026-03-12 | 15:00; 17:30; 18:45',
          '2026-03-14 | 10:00',
        ],
        empty: 'All lessons are taken this week',
        choose: 'Take this lesson',
        path: 'kits/tutoring',
        rowDoc: 'A day, and its free lessons.',
      }),
      'exam-results': ranking({
        doc: 'By how much students got better, counted honestly.',
        title: 'What came out of it',
        what: 'After half a year',
        measure: 'Students',
        attribute: { name: 'exam-results', label: 'Results of the students' },
        rows: [
          'Two grades better | 9',
          'One grade better | 21',
          'The same grade | 6',
          'Stopped early | 3',
        ],
        empty: 'Nobody has taken an exam yet',
      }),
      'teaching-material': pictures({
        doc: 'Pages from the material that belongs to the lessons.',
        title: 'What we work with',
        attribute: { name: 'teaching-material', label: 'Teaching material' },
        rows: [
          'drawn:frame:20:0 | Fractions, explained with a pizza',
          'drawn:book:200:0 | 40 exercises, from easy to nasty',
          'drawn:book:40:0 | The notebook every student gets',
        ],
        empty: 'Bring your own school books',
      }),
    }),
  ),

  'translation-and-writing': kit(
    `
Service* | choice | Translation; Proofreading; Writing; Interpreting; Subtitles
From* | language | en; de; es
Into* | language | de; en; es
Price for a word* | number | 0.12; 0.08; 0.22
Smallest order | number | 40; 25; 90
Words a day | number | 2200; 5000; 1200
Sworn | yes | yes; no
Mother tongue | language | de; en; es
Second pair of eyes | choice | Included; For a third more; No
Files | tags | DOCX, PDF, HTML; Subtitles
Years doing this | number years | 12; 4
`,
    (fact) => ({
      'language-pairs': tags({
        doc: 'From which language into which.',
        title: 'From which language into which',
        icon: 'globe',
        attribute: { name: 'language-pairs', label: 'Language pairs' },
        rows: [
          'English to German',
          'Spanish to German',
          'German to English, with a colleague',
        ],
        empty: 'Ask for your languages',
      }),
      'word-count-price': fact.asks(
        calculator({
          doc: 'What a text costs, and when it is ready.',
          title: 'What does your text cost?',
          fields: [
            'words:Words:words:1200:50:200000:50',
            'price:Price for a word:money:0.12:0.02:1:0.01',
            'least:Smallest order:money:40:0:500:5',
            'speed:Words a day:words:2200:200:10000:100',
          ],
          results: [
            'total:Price:money',
            'days:Ready in:days',
            'pages:That is:pages',
          ],
          how: 'A page has about 250 words.',
          body: `const total = Math.max(least, words * price);
const days = Math.ceil(words / speed);
const pages = Math.ceil(words / 250);`,
          from: fact.start('Price for a word', 'price'),
          other: { words: 200 },
        }),
        'Price for a word',
      ),
      'sample-text': explainer({
        doc: 'The same sentences before and after.',
        title: 'How it reads afterwards',
        attribute: { name: 'sample-text', label: 'Sample of the work' },
        rows: [
          'Before | “The product is distinguished by a high degree of quietness during its operation.”',
          'After | “You won’t hear it.”',
          'Why | Nobody says “distinguished by”. And the short one fits on a label.',
        ],
        empty: 'Ask for a sample, half a page is free',
      }),
      'turnaround-time': steps({
        doc: 'What happens with a text, day by day.',
        title: 'From your file to the finished text',
        attribute: { name: 'turnaround', label: 'How long it takes' },
        columns: 'when:When|title:Step|text:What happens',
        rows: [
          'Today | You send the file | You get a price within two hours.',
          'Day 1 | First version | With questions, if a sentence can mean two things.',
          'Day 2 | A colleague reads it | Without having seen the original.',
          'Day 3 | You get it | In the same layout. Changes are free for two weeks.',
        ],
        empty: 'Ask how long it takes',
      }),
      'specialist-fields': tags({
        doc: 'Fields in which the words are known.',
        title: 'At home in these fields',
        icon: 'check',
        attribute: { name: 'specialist-fields', label: 'Fields' },
        rows: [
          'Contracts',
          'Medical devices',
          'Recipes',
          'Software texts',
          'Letters to an authority',
        ],
        empty: 'All kinds of texts',
      }),
    }),
  ),
};
